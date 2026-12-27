import type { StatsEvent } from "@/lib/stats/events";
import { record } from "@/lib/stats/record";
import { hasSession } from "@/lib/stats/session";
import { isStatsEnabled } from "@/lib/stats/store";
import { isFlooding } from "@/lib/stats/throttle";

const MAX_BODY = 2000;
/** Per address and minute. A whole classroom behind one connection stays well below it. */
const MAX_EVENTS = 300;

const done = () => new Response(null, { status: 204 });

export async function POST(request: Request) {
  if (!isStatsEnabled) return done();
  // Browsers always send Origin on a beacon; anything else isn't a visit to this site.
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) return done();
  if (Number(request.headers.get("content-length") ?? Infinity) > MAX_BODY) return done();
  if (isFlooding(request.headers, "visita", MAX_EVENTS)) return done();
  // Whoever is signed in to the panel is us, not a visitor.
  if (await hasSession()) return done();

  const text = await request.text();
  try {
    const event = JSON.parse(text) as StatsEvent | null;
    if (event && typeof event === "object") await record(event, request.headers);
  } catch (error) {
    console.error("Visit not counted:", error);
  }
  return done();
}
