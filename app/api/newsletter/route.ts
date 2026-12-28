import { getOpportunities } from "@/lib/data/opportunities";
import { isNewsletterEnabled, subscribe, type SubscriberProfile } from "@/lib/newsletter";
import { describeProfile, parseProfile, profileQuery, recommend, recommendationLine } from "@/lib/recommend";
import { isFlooding } from "@/lib/stats/throttle";
import { openGrantsCookie, profilePass } from "@/lib/subscriber-access";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Up to three words of letters: the name goes into an email, which must not carry anyone else's message or links. */
const NAME = /^(?=.{1,30}$)\p{L}[\p{L}\p{M}'-]*(?: \p{L}[\p{L}\p{M}'-]*){0,2}$/u;

type Body = { email?: unknown; website?: unknown; name?: unknown; profile?: unknown };

/** The grants are worked out again here, so the email never repeats text sent by the browser. */
async function readProfile({ name, profile }: Body): Promise<SubscriberProfile | "invalid"> {
  const answers = profile && typeof profile === "object" ? parseProfile(profile as Record<string, unknown>) : undefined;
  const cleanName = typeof name === "string" ? name.trim().replace(/\s+/g, " ").replace(/’/g, "'") : "";
  if (!answers || !NAME.test(cleanName)) return "invalid";
  const query = profileQuery(answers);
  const grants = recommend(await getOpportunities(), answers).map((r) => recommendationLine(r));
  return { name: cleanName, description: describeProfile(answers), query: `${query}&pase=${profilePass(query)}`, grants };
}

export async function POST(request: Request) {
  if (!isNewsletterEnabled) return Response.json({ error: "disabled" }, { status: 503 });
  if (isFlooding(request.headers, 6, "newsletter:")) return Response.json({ error: "busy" }, { status: 429 });

  const body = (await request.json().catch(() => null)) as Body | null;
  // Hidden field: only bots fill it in. They get a normal answer and nothing is stored.
  if (body?.website) return Response.json({ ok: true });

  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ error: "email" }, { status: 400 });

  const profile = body?.profile ? await readProfile(body) : undefined;
  if (profile === "invalid") return Response.json({ error: "profile" }, { status: 400 });

  // The same answer whether or not the address was already on the list, so nobody can find out who subscribes.
  const ok = await subscribe(email, profile);
  const headers: HeadersInit = ok && profile ? { "Set-Cookie": openGrantsCookie() } : {};
  return Response.json({ ok }, { status: ok ? 200 : 502, headers });
}
