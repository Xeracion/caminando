import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { countLoginAttempt } from "./store";
import { clientAddress } from "./throttle";

const COOKIE = "panel";
const SESSION_SECONDS = 60 * 60 * 24 * 30;
const ATTEMPT_WINDOW_SECONDS = 600;
const MAX_ATTEMPTS = 10;

const password = process.env.STATS_PASSWORD ?? "";
export const isPanelReady = password.length >= 12;

const sign = (value: string) => createHmac("sha256", password).update(value).digest();

/** The cookie holds only its expiry date, signed. Changing the password closes every open session. */
export async function hasSession(): Promise<boolean> {
  if (!isPanelReady) return false;
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!expires || !signature || !(Number(expires) > Date.now())) return false;
  const given = Buffer.from(signature, "hex");
  const expected = sign(`sesion:${expires}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function openSession(attempt: string): Promise<"ok" | "wrong" | "wait"> {
  if (!isPanelReady) return "wrong";
  // Each address has its own allowance, so nobody can use up Pam's. Only a keyed hash of it is stored, for ten minutes.
  const visitor = sign(`direccion:${clientAddress(await headers())}`).toString("hex");
  if ((await countLoginAttempt(visitor, ATTEMPT_WINDOW_SECONDS)) > MAX_ATTEMPTS) return "wait";
  if (!timingSafeEqual(sign(`clave:${attempt}`), sign(`clave:${password}`))) return "wrong";
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(`sesion:${expires}`).toString("hex")}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_SECONDS,
  });
  return "ok";
}

export async function closeSession() {
  (await cookies()).delete(COOKIE);
}
