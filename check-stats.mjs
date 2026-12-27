// Temporary: tells apart which preview variable is missing, without printing any value.
const env = process.env;
if (env.VERCEL_ENV === "preview" && !(Object.keys(env).some((k) => /REDIS|KV_|UPSTASH/.test(k)))) process.exit(1);
