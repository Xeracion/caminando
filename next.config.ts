import type { NextConfig } from "next";

// Temporary: the preview build fails when a required variable is missing. Prints no values.
export default async function config(): Promise<NextConfig> {
  const e = process.env;
  if (e.VERCEL_ENV === "preview" && !(e.KIT_API_KEY)) throw new Error("Check failed: KIT_API_KEY");
  return {};
}
