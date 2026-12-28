import { isFlooding } from "@/lib/stats/throttle";
import { openAccess } from "@/lib/subscriber-access";

/** Called by the page that the links in Pam's emails open, with the key they carry. */
export async function POST(request: Request) {
  if (isFlooding(request.headers, 10, "suscripcion:")) return new Response(null, { status: 429 });
  const body = (await request.json().catch(() => null)) as { clave?: unknown } | null;
  const cookie = openAccess(body?.clave);
  return new Response(null, cookie ? { status: 204, headers: { "Set-Cookie": cookie } } : { status: 403 });
}
