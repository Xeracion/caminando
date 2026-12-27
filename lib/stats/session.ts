import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { countLoginAttempt } from "./store";
import { isFlooding } from "./throttle";

const COOKIE = "panel";
const SESSION_SECONDS = 60 * 60 * 24 * 30;
const ATTEMPT_WINDOW_SECONDS = 600;
const MAX_ATTEMPTS = 20;
const MAX_ATTEMPTS_PER_MINUTE = 5;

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
  // Stops one address early, so it can't use up the shared allowance below and lock Pam out.
  if (isFlooding(await headers(), "acceso", MAX_ATTEMPTS_PER_MINUTE)) return "wait";
  if ((await countLoginAttempt(ATTEMPT_WINDOW_SECONDS)) > MAX_ATTEMPTS) return "wait";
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
