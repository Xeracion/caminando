import "server-only";
import { getCountries } from "@/lib/data/countries";
import { getGuides } from "@/lib/data/guides";
import { getOpportunities } from "@/lib/data/opportunities";
import { getStories } from "@/lib/data/stories";
import { NATIONALITIES, nationalitySlug } from "@/lib/nationalities";
import { AREA_LABEL, FUNDING_LABEL, LEVEL_LABEL } from "@/lib/types";
import { today } from "./days";
import type { StatsEvent } from "./events";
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
    if (host.includes(".")) return host.replace(/^www\./, "");
  }
  return "Directo o sin datos";
}

/** Content pages must exist. Top-level ones only need the right shape, so new sections count without listing them here. */
async function isRealPage(path: string): Promise<boolean> {
  const [, section = "", slug, extra, ...rest] = path.split("/");
  if (rest.length > 0) return false;
  if (slug === undefined) return /^[a-z0-9-]{0,40}$/.test(section);
  if (section === "becas" && slug === "para") return NATIONALITIES.some((n) => nationalitySlug(n.name) === extra);
  if (extra !== undefined) return false;
  const lists = {
    oportunidades: getOpportunities,
    paises: getCountries,
    historias: getStories,
    guias: getGuides,
  };
  if (!Object.hasOwn(lists, section)) return false;
  return (await lists[section as keyof typeof lists]()).some((item) => item.slug === slug);
}

async function isRealFilter(filter: string): Promise<boolean> {
  const [name, value] = filter.split(":");
  switch (name) {
    case "nacionalidad":
      return NATIONALITIES.some((n) => n.code === value);
    case "nivel":
      return Object.hasOwn(LEVEL_LABEL, value);
    case "area":
      return Object.hasOwn(AREA_LABEL, value);
    case "financiacion":
      return Object.hasOwn(FUNDING_LABEL, value);
    case "destino":
      return (await getCountries()).some((c) => c.slug === value);
    default:
      return false;
  }
}

async function toFields(event: StatsEvent, headers: Headers): Promise<string[]> {
  switch (event.type) {
    case "pagina": {
      if (typeof event.path !== "string" || !(await isRealPage(event.path))) return [];
      const fields = ["total:paginas", `pagina:${event.path}`];
      const nationality = NATIONALITIES.find((n) => event.path === `/becas/para/${nationalitySlug(n.name)}`);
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
      const filters = [...new Set(event.filters.filter((f) => typeof f === "string"))].slice(0, 5);
      const real = await Promise.all(filters.map(isRealFilter));
      return filters.filter((_, i) => real[i]);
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
