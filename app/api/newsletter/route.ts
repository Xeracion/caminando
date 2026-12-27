import { filtersToQuery, parseFilters } from "@/lib/search";
import { isNewsletterEnabled, subscribe } from "@/lib/newsletter";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  if (!isNewsletterEnabled) return Response.json({ error: "disabled" }, { status: 503 });

  const body = (await request.json().catch(() => null)) as { email?: unknown; filters?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ error: "email" }, { status: 400 });

  const filters =
    typeof body?.filters === "string"
      ? filtersToQuery(parseFilters(Object.fromEntries(new URLSearchParams(body.filters.slice(0, 500)))))
      : "";

  const ok = await subscribe(email, filters);
  return Response.json({ ok }, { status: ok ? 200 : 502 });
}
