import { toPlainText } from "@portabletext/react";
import { getLifecycle, isActiveOrClosing } from "./lifecycle";
import { nationalityName } from "./nationalities";
import {
  AREA_LABEL,
  CATEGORY_LABEL,
  FUNDING_LABEL,
  LEVEL_LABEL,
  type Country,
  type Opportunity,
  type OpportunityCategory,
} from "./types";

/** Filter state. Keys double as the URL parameters, so every search can be shared as a link. */
export const FILTER_KEYS = ["q", "categoria", "nacionalidad", "pais", "nivel", "area", "financiacion", "estado"] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];
export type Filters = Partial<Record<FilterKey, string>>;

export const STATUS_OPTIONS = [
  { value: "", label: "Vigentes" },
  { value: "abierta", label: "Abiertas" },
  { value: "proxima", label: "Próximas" },
  { value: "cerrada", label: "Cerradas" },
  { value: "todas", label: "Todas" },
];

export type RawSearchParams = Record<string, string | string[] | undefined>;

export function parseFilters(params: RawSearchParams): Filters {
  const filters: Filters = {};
  for (const key of FILTER_KEYS) {
    const raw = params[key];
    const value = (Array.isArray(raw) ? raw[0] : raw)?.trim();
    if (value) filters[key] = value;
  }
  return filters;
}

export function filtersToQuery(filters: Filters): string {
  const params = new URLSearchParams();
  for (const key of FILTER_KEYS) if (filters[key]) params.set(key, filters[key]);
  return params.toString();
}

export function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// "beca de maestría en Alemania" should search for "maestria" and "alemania".
const STOPWORDS = new Set(
  "a al con de del el en la las los para por un una y o beca becas estudiar estudio estudios quiero".split(" "),
);

function toTerms(query: string): string[] {
  return normalizeText(query)
    .split(/[^a-z0-9ñ]+/)
    .filter((t) => t && !STOPWORDS.has(t))
    .map((t) => (t.length > 4 ? t.replace(/s$/, "") : t));
}

function searchableText(o: Opportunity, countryName: string): string {
  return normalizeText(
    [
      o.title,
      toPlainText(o.summary as Parameters<typeof toPlainText>[0]),
      countryName,
      CATEGORY_LABEL[o.category],
      o.level,
      o.fundingNote,
      o.sourceName,
      ...(o.levels ?? []).map((l) => LEVEL_LABEL[l]),
      ...(o.areas ?? []).map((a) => AREA_LABEL[a]),
      o.funding && FUNDING_LABEL[o.funding],
      ...(o.nationalities ?? []).map(nationalityName),
    ]
      .filter(Boolean)
      .join(" "),
  );
}

/** true / false when the entry says so; null when it doesn't state that facet. */
type Match = boolean | null;

function matchList(values: string[] | undefined, wanted: string, wildcard?: string): Match {
  if (!values?.length) return null;
  return values.includes(wanted) || (wildcard !== undefined && values.includes(wildcard));
}

function matchNationality(o: Opportunity, code: string): Match {
  if (o.openToLatam) return true;
  return matchList(o.nationalities, code);
}

function matchStatus(o: Opportunity, wanted: string | undefined, today: Date): Match {
  if (!wanted) return isActiveOrClosing(o, today);
  if (wanted === "todas") return true;
  if (o.category === "migracion") return false;
  const { status } = getLifecycle(o, today);
  if (status === "consultar") return wanted === "cerrada" ? false : null;
  return (status === "por-cerrar" ? "abierta" : status) === wanted;
}

export interface SearchResult {
  matches: Opportunity[];
  /** Fit every filter they have data for, but don't state at least one of them. */
  unconfirmed: Opportunity[];
}

export function searchOpportunities(
  opportunities: Opportunity[],
  countries: Country[],
  filters: Filters,
  today: Date = new Date(),
): SearchResult {
  const countryName = new Map(countries.map((c) => [c.slug, c.name]));
  const terms = toTerms(filters.q ?? "");
  const result: SearchResult = { matches: [], unconfirmed: [] };

  for (const o of opportunities) {
    if (filters.categoria && o.category !== (filters.categoria as OpportunityCategory)) continue;
    if (filters.pais && o.countrySlug !== filters.pais) continue;
    if (terms.length > 0) {
      const text = searchableText(o, countryName.get(o.countrySlug) ?? "");
      if (!terms.every((t) => text.includes(t))) continue;
    }

    const checks: Match[] = [matchStatus(o, filters.estado, today)];
    if (filters.nacionalidad) checks.push(matchNationality(o, filters.nacionalidad));
    if (filters.nivel) checks.push(matchList(o.levels, filters.nivel));
    if (filters.area) checks.push(matchList(o.areas, filters.area, "todas"));
    if (filters.financiacion) checks.push(o.funding ? o.funding === filters.financiacion : null);

    if (checks.includes(false)) continue;
    (checks.includes(null) ? result.unconfirmed : result.matches).push(o);
  }
  return result;
}
