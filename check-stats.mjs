// Temporary: tells apart which preview variable is missing, without printing any value.
const env = process.env;
if (env.VERCEL_ENV === "preview" && !((env.STATS_PASSWORD ?? "").length >= 12)) process.exit(1);
