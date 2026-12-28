import "server-only";
import { getCountries } from "@/lib/data/countries";
import { getOpportunities } from "@/lib/data/opportunities";
import { findNationality, NATIONALITIES, nationalityPath } from "@/lib/nationalities";
import { AREA_LABEL, FUNDING_LABEL, LEVEL_LABEL } from "@/lib/types";
import { today } from "./days";
import type { StatsEvent } from "./events";
import { getPages } from "./pages";
import { addToDay } from "./store";

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|monitor|python|curl|wget/i;

/** Apps that open links in their own browser and usually hide where the visit came from. */
const IN_APP: [RegExp, string][] = [
  [/Instagram/, "Instagram"],
  [/FBAN|FBAV/, "Facebook"],
  [/musical_ly|BytedanceWebview|TikTok/i, "TikTok"],
  [/LinkedInApp/, "LinkedIn"],
];

const SOURCES: [RegExp, string][] = [
  [/(^|\.)instagram(\.com)?$/, "Instagram"],
  [/(^|\.)(facebook(\.com)?|fb\.me|fb)$/, "Facebook"],
  [/(^|\.)tiktok(\.com)?$/, "TikTok"],
  [/(^|\.)(youtube(\.com)?|youtu\.be)$/, "YouTube"],
  [/(^|\.)(linkedin(\.com)?|lnkd\.in)$/, "LinkedIn"],
  [/(^|\.)(whatsapp(\.com)?|wa\.me)$/, "WhatsApp"],
  [/(^|\.)(telegram(\.org)?|t\.me)$/, "Telegram"],
  [/^(t\.co|x\.com|(www\.)?twitter(\.com)?)$/, "X"],
  [/(^|\.)(chatgpt\.com|openai\.com|chatgpt)$/, "ChatGPT"],
  [/^mail\.|^(newsletter|email|kit)$/, "Correo o newsletter"],
  [/^(www\.)?google(\.[a-z.]+)?$|googlequicksearchbox$/, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
];

function sourceOf(arrival: { referrer?: unknown; campaign?: unknown }, userAgent: string): string {
  const inApp = IN_APP.find(([pattern]) => pattern.test(userAgent));
  if (inApp) return inApp[1];
  for (const raw of [arrival.campaign, arrival.referrer]) {
    if (typeof raw !== "string") continue;
    const host = raw.toLowerCase();
    if (!/^[a-z0-9.-]{1,60}$/.test(host)) continue;
    const known = SOURCES.find(([pattern]) => pattern.test(host));
    if (known) return known[1];
    if (host.includes(".")) return "Otras webs";
  }
  return "Directo o sin datos";
}

/** The counter for a filter from the site's own lists, or nothing if the browser sent something else. */
async function filterField(filter: unknown): Promise<string | undefined> {
  if (typeof filter !== "string") return undefined;
  if (filter.startsWith("nacionalidad:")) {
    // On the home page the country is typed, so it comes by name.
    const nationality = findNationality(filter.slice("nacionalidad:".length));
    return nationality && `nacionalidad:${nationality.code}`;
  }
  const options = {
    nivel: Object.keys(LEVEL_LABEL),
    area: Object.keys(AREA_LABEL),
    financiacion: Object.keys(FUNDING_LABEL),
    destino: (await getCountries()).map((c) => c.slug),
  };
  for (const [name, values] of Object.entries(options)) {
    const value = values.find((v) => filter === `${name}:${v}`);
    if (value) return `${name}:${value}`;
  }
  return undefined;
}

/** Counters an event adds to. Every one comes from a closed list, so requests can't create new ones. */
async function toFields(event: StatsEvent, headers: Headers): Promise<string[]> {
  switch (event.type) {
    case "pagina": {
      if (typeof event.path !== "string" || !(await getPages()).has(event.path)) return [];
      const fields = ["total:paginas", `pagina:${event.path}`];
      const nationality = NATIONALITIES.find((n) => event.path === nationalityPath(n.name));
      if (nationality) fields.push(`nacionalidad:${nationality.code}`);
      if (event.arrival) {
        const userAgent = headers.get("user-agent") ?? "";
        const country = headers.get("x-vercel-ip-country") ?? "";
        fields.push(
          "total:visitas",
          `origen:${sourceOf(event.arrival, userAgent)}`,
          `pais:${/^[A-Z]{2}$/.test(country) ? country : "ZZ"}`,
          `dispositivo:${/Mobi|Android|iPhone|iPad/.test(userAgent) ? "movil" : "ordenador"}`,
        );
      }
      return fields;
    }
    case "busqueda": {
      if (!Array.isArray(event.filters)) return [];
      const fields = await Promise.all(event.filters.slice(0, 5).map(filterField));
      return [...new Set(fields.filter((f) => f !== undefined))];
    }
    case "guardada":
    case "oficial": {
      const exists = (await getOpportunities()).some((o) => o.slug === event.slug);
      return exists ? [`total:${event.type === "guardada" ? "guardadas" : "oficiales"}`, `${event.type}:${event.slug}`] : [];
    }
    default:
      return [];
  }
}

export async function record(event: StatsEvent, headers: Headers): Promise<void> {
  if (BOT.test(headers.get("user-agent") ?? "bot")) return;
  await addToDay(today(), await toFields(event, headers));
}
