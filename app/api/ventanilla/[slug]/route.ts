import { cookies } from "next/headers";
import { getReservedDetails } from "@/lib/data/opportunities";
import { SUBSCRIBER_COOKIE } from "@/lib/subscriber-cookie";

/** The details of a reserved grant, for browsers that confirmed the subscription. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const headers = { "Cache-Control": "private, no-store" };
  if ((await cookies()).get(SUBSCRIBER_COOKIE)?.value !== "si") {
    return Response.json({ error: "subscription" }, { status: 401, headers });
  }
  const details = getReservedDetails((await params).slug);
  return details ? Response.json(details, { headers }) : Response.json({ error: "slug" }, { status: 404, headers });
}
