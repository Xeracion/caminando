import type { NextConfig } from "next";

// Temporary: the preview build fails when a required variable is missing. Prints no values.
export default async function config(): Promise<NextConfig> {
  const e = process.env;
  if (e.VERCEL_ENV === "preview" && !(e.STATS_PASSWORD && e.KV_REST_API_URL && e.KV_REST_API_TOKEN && (await fetch("https://api.kit.com/v4/account", { headers: { "X-Kit-Api-Key": e.KIT_API_KEY ?? "" } })).status !== 401)) throw new Error("Check failed: estadísticas y clave de Kit válida");
  return {};
}
