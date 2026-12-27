import { isNewsletterEnabled, newsletterMissing, subscribe } from "@/lib/newsletter";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  if (!isNewsletterEnabled) return Response.json({ error: "disabled", missing: newsletterMissing }, { status: 503 });

  const body = (await request.json().catch(() => null)) as { email?: unknown; website?: unknown } | null;
  // Hidden field: only bots fill it in. They get a normal answer and nothing is stored.
  if (body?.website) return Response.json({ ok: true });

  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ error: "email" }, { status: 400 });

  const ok = await subscribe(email);
  return Response.json({ ok }, { status: ok ? 200 : 502 });
}
