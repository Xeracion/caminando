import "server-only";

const WINDOW_MS = 60_000;
const MAX_ADDRESSES = 5000;

let windowStart = 0;
let hits = new Map<string, number>();

/** Set by Vercel, so visitors can't choose it. IPv6 is cut to its network, which is what one connection gets. */
export function clientAddress(headers: Headers): string {
  const address = headers.get("x-real-ip") ?? "";
  return address.includes(":") && !address.includes(".") ? address.split(":").slice(0, 4).join(":") : address;
}

/**
 * True when one address sends more than `limit` requests in a minute. Each `scope` counts apart.
 * Kept only in this server's memory and forgotten every minute: addresses are never stored.
 */
export function isFlooding(headers: Headers, limit: number, scope = ""): boolean {
  // Starting over when full keeps a crowd of addresses from shutting out everyone else.
  if (Date.now() - windowStart > WINDOW_MS || hits.size >= MAX_ADDRESSES) {
    windowStart = Date.now();
    hits = new Map();
  }
  const address = scope + clientAddress(headers);
  const count = (hits.get(address) ?? 0) + 1;
  hits.set(address, count);
  return count > limit;
}
