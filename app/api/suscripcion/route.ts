import { subscriberCookie } from "@/lib/subscriber-cookie";

/** Called by the page that Kit's confirmation link opens. */
export async function POST() {
  return new Response(null, { status: 204, headers: { "Set-Cookie": subscriberCookie } });
}
