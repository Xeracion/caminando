import { isNewsletterEnabled, subscribe } from "@/lib/newsletter";
import { isFlooding } from "@/lib/stats/throttle";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  if (!isNewsletterEnabled) return Response.json({ error: "disabled" }, { status: 503 });
  if (isFlooding(request.headers, 6, "newsletter:")) return Response.json({ error: "busy" }, { status: 429 });

  const body = (await request.json().catch(() => null)) as { email?: unknown; website?: unknown } | null;
  // Hidden field: only bots fill it in. They get a normal answer and nothing is stored.
  if (body?.website) return Response.json({ ok: true });

  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ error: "email" }, { status: 400 });

  // The same answer whether or not the address was already on the list, so nobody can find out who subscribes.
  const ok = await subscribe(email);
  return Response.json({ ok }, { status: ok ? 200 : 502 });
}
