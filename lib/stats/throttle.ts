import "server-only";

const WINDOW_MS = 60_000;
const MAX_ADDRESSES = 5000;

let windowStart = 0;
let hits = new Map<string, number>();

/**
 * True when one address sends more than `limit` requests of a kind in a minute.
 * Kept only in this server's memory and forgotten every minute: addresses are never stored.
 */
export function isFlooding(headers: Headers, kind: string, limit: number): boolean {
  if (Date.now() - windowStart > WINDOW_MS) {
    windowStart = Date.now();
    hits = new Map();
  }
  const key = `${kind}:${headers.get("x-real-ip") ?? ""}`;
  const count = (hits.get(key) ?? 0) + 1;
  if (count === 1 && hits.size >= MAX_ADDRESSES) return true;
  hits.set(key, count);
  return count > limit;
}
