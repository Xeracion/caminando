import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { SUBSCRIBER_COOKIE } from "./subscriber-cookie";

/**
 * Subscribers get in with a link that only travels by email: /suscripcion-confirmada?clave=…
 * The Kit form redirects there after the confirmation click, and newsletters carry it for other devices.
 * This is the SHA-256 of that key, never the key itself. To change it, replace this and the address in the Kit form.
 */
const KEY_HASH = Buffer.from("35524b21e47796c572a5464fb4f657d594557bcbb79aed4e7e1ff23288a1649c", "hex");
const YEAR_S = 31_536_000;

const sign = (expires: string) =>
  createHmac("sha256", process.env.KIT_API_KEY ?? "").update(`caminante:${expires}`).digest();

/** A year of access for whoever brings the key from an email. It says nothing about who they are. */
export function openAccess(key: unknown): string | null {
  if (!process.env.KIT_API_KEY || typeof key !== "string") return null;
  if (!timingSafeEqual(createHash("sha256").update(key).digest(), KEY_HASH)) return null;
  const expires = String(Math.floor(Date.now() / 1000) + YEAR_S);
  const value = `${expires}.${sign(expires).toString("base64url")}`;
  return `${SUBSCRIBER_COOKIE}=${value}; Path=/; Max-Age=${YEAR_S}; SameSite=Lax; Secure`;
}

export function hasAccess(cookie: string | undefined): boolean {
  if (!process.env.KIT_API_KEY || !cookie) return false;
  const [expires, signature = ""] = cookie.split(".");
  const given = Buffer.from(signature, "base64url");
  const expected = sign(expires);
  return given.length === expected.length && timingSafeEqual(given, expected) && Number(expires) > Date.now() / 1000;
}
