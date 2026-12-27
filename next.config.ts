import type { NextConfig } from "next";

// Temporary: the preview build fails when a required variable is missing. Prints no values.
export default async function config(): Promise<NextConfig> {
  const e = process.env;
  if (e.VERCEL_ENV === "preview" && !(e.VARIABLE_QUE_NO_EXISTE)) throw new Error("Check failed: control que debe fallar");
  return {};
}
