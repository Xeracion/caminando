import { getOpportunities } from "@/lib/data/opportunities";
import { isNewsletterEnabled, subscribe } from "@/lib/newsletter";
import { parseProfile, recommend, type Profile } from "@/lib/recommend";
import { isFlooding } from "@/lib/stats/throttle";
import { openGrantsCookie } from "@/lib/subscriber-access";
import { describeForKit } from "@/lib/subscriber-profile";
import { sendWelcomeEmail } from "@/lib/welcome-email";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Up to three words of letters: the name goes into an email, which must not carry anyone else's message or links. */
const NAME = /^(?=.{1,30}$)\p{L}[\p{L}\p{M}'-]*(?: \p{L}[\p{L}\p{M}'-]*){0,2}$/u;

type Body = { email?: unknown; website?: unknown; name?: unknown; profile?: unknown };

/** The grants are worked out again here, so the email never repeats text sent by the browser. */
function readProfile({ name, profile }: Body): { name: string; profile: Profile } | "invalid" {
  const answers = profile && typeof profile === "object" ? parseProfile(profile as Record<string, unknown>) : undefined;
  const cleanName = typeof name === "string" ? name.trim().replace(/\s+/g, " ").replace(/’/g, "'") : "";
  return answers && NAME.test(cleanName) ? { name: cleanName, profile: answers } : "invalid";
}

export async function POST(request: Request) {
  if (!isNewsletterEnabled) return Response.json({ error: "disabled" }, { status: 503 });
  if (isFlooding(request.headers, 6, "newsletter:")) return Response.json({ error: "busy" }, { status: 429 });

  const body = (await request.json().catch(() => null)) as Body | null;
  // Hidden field: only bots fill it in. They get a normal answer and nothing is stored.
  if (body?.website) return Response.json({ ok: true });

  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ error: "email" }, { status: 400 });

  const person = body?.profile ? readProfile(body) : undefined;
  if (person === "invalid") return Response.json({ error: "profile" }, { status: 400 });

  // The same answer whether or not the address was already on the list, so nobody can find out who subscribes.
  const chosen = person ? recommend(await getOpportunities(), person.profile) : [];
  const sent = await sendWelcomeEmail({ email, ...person }, chosen);
  const ok = sent || (await subscribe(email, person && describeForKit(person.name, person.profile, chosen)));
  const headers: HeadersInit = ok && person ? { "Set-Cookie": openGrantsCookie() } : {};
  // Kit writes only once to each address; our own email reaches everyone.
  return Response.json({ ok, onlyNew: !sent }, { status: ok ? 200 : 502, headers });
}
