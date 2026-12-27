// Temporary: fails the preview build unless the real database behaves as lib/stats/store.ts expects.
const { KV_REST_API_URL: url, KV_REST_API_TOKEN: token, STATS_PASSWORD: password, VERCEL_ENV } = process.env;
if (VERCEL_ENV !== "preview") process.exit(0);
const fail = (why) => { console.error("Stats check:", why); process.exit(1); };
if (!url || !token) fail("no database variables");
if ((password ?? "").length < 12) fail("password missing or too short");
const key = "prueba:comprobacion";
const response = await fetch(`${url}/pipeline`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}` },
  body: JSON.stringify([["DEL", key], ["HINCRBY", key, "total:visitas", 1], ["HINCRBY", key, "total:visitas", 1], ["HGETALL", key], ["DEL", key], ["INCR", key], ["EXPIRE", key, 60]]),
});
if (!response.ok) fail(`status ${response.status}`);
const r = await response.json();
if (r.some((x) => x.error)) fail("a command was refused");
if (JSON.stringify(r[3].result.map(String)) !== '["total:visitas","2"]' || Number(r[5].result) !== 1) fail("unexpected reply");
console.log("Stats check: ok");
