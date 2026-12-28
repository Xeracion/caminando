import "server-only";

/**
 * Visit statistics live in Redis as one hash of counters per day. Nothing about
 * an individual visit is ever written: no IP, no identifier, no time of day.
 */
const url = process.env.KV_REST_API_URL;
const token = process.env.KV_REST_API_TOKEN;
// Preview deployments share the database, so they count apart from the real figures.
const prefix = (process.env.VERCEL_ENV ?? "production") === "production" ? "" : "prueba:";

export const isStatsEnabled = Boolean(url && token);

export type Counters = Record<string, number>;

async function pipeline(commands: (string | number)[][]): Promise<unknown[]> {
  if (!isStatsEnabled) throw new Error("Stats storage is not configured");
  const response = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Stats storage answered ${response.status}`);
  const replies = (await response.json()) as { result?: unknown; error?: string }[];
  return replies.map((reply) => {
    if (reply.error) throw new Error(`Stats storage: ${reply.error}`);
    return reply.result;
  });
}

const dayKey = (day: string) => `${prefix}visitas:${day}`;

export async function addToDay(day: string, fields: string[]): Promise<void> {
  if (fields.length > 0) await pipeline(fields.map((field) => ["HINCRBY", dayKey(day), field, 1]));
}

/** Counters of each day, in the order asked. */
export async function readDays(days: string[]): Promise<Counters[]> {
  const replies = await pipeline(days.map((day) => ["HGETALL", dayKey(day)]));
  return replies.map((reply) => {
    const flat = Array.isArray(reply) ? reply : [];
    const counters: Counters = Object.create(null);
    for (let i = 0; i < flat.length; i += 2) counters[String(flat[i])] = Number(flat[i + 1]);
    return counters;
  });
}

/** Counts a login attempt by one visitor and returns how many they have made in the current window. */
export async function countLoginAttempt(visitor: string, windowSeconds: number): Promise<number> {
  const key = `${prefix}accesos:${Math.floor(Date.now() / 1000 / windowSeconds)}:${visitor}`;
  const [attempts] = await pipeline([
    ["INCR", key],
    ["EXPIRE", key, windowSeconds],
  ]);
  return Number(attempts);
}
