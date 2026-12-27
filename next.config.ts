import type { NextConfig } from "next";

// Temporary: the preview build fails when a required variable is missing. Prints no values.
export default async function config(): Promise<NextConfig> {
  const e = process.env;
  if (e.VERCEL_ENV === "preview" && !((e.STATS_PASSWORD ?? "").length >= 12 && (await fetch(`${e.KV_REST_API_URL}/ping`, { headers: { Authorization: `Bearer ${e.KV_REST_API_TOKEN}` } })).ok)) throw new Error("Check failed: base de datos y contraseña del panel");
  return {};
}
