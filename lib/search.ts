import { toPlainText } from "@portabletext/react";
import { getLifecycle, isActiveOrClosing } from "./lifecycle";
import { nationalityName } from "./nationalities";
import { normalizeText, parseQuery, type Criterion } from "./search-terms";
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

function searchableText(o: Opportunity, country?: Country): string {
  return normalizeText(
    [
      o.title,
      toPlainText(o.summary as Parameters<typeof toPlainText>[0]),
      country?.name,
      country?.region,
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

function matchList(values: string[] | undefined, wanted: string | string[], wildcard?: string): Match {
  if (!values?.length) return null;
  return values.some((v) => v === wildcard || (Array.isArray(wanted) ? wanted.includes(v) : v === wanted));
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

/** `text` starts and ends with a space, so words only match from their beginning. */
const mentions = (text: string, { words }: Criterion) => words.some((w) => text.includes(` ${w}`));

function matchCriterion(o: Opportunity, text: string, c: Criterion): Match {
  if (mentions(text, c)) return true;
  if (c.nationality) return matchNationality(o, c.nationality);
  if (c.levels) return matchList(o.levels, c.levels);
  if (c.areas) return matchList(o.areas, c.areas, "todas");
  if (c.funding) return o.funding ? o.funding === c.funding : null;
  return false;
}

export interface SearchResult {
  matches: Opportunity[];
  /** Fit every filter they have data for, but don't state at least one of them. */
  unconfirmed: Opportunity[];
  /** Mention the words of the query themselves, not just a facet that covers them. */
  named: Set<Opportunity>;
}

export function searchOpportunities(
  opportunities: Opportunity[],
  countries: Country[],
  filters: Filters,
  today: Date = new Date(),
): SearchResult {
  const countryBySlug = new Map(countries.map((c) => [c.slug, c]));
  const criteria = parseQuery(filters.q ?? "");
  const result: SearchResult = { matches: [], unconfirmed: [], named: new Set() };

  for (const o of opportunities) {
    if (filters.categoria && o.category !== (filters.categoria as OpportunityCategory)) continue;
    if (filters.pais && o.countrySlug !== filters.pais) continue;

    const checks: Match[] = [matchStatus(o, filters.estado, today)];
    if (criteria.length > 0) {
      const text = ` ${searchableText(o, countryBySlug.get(o.countrySlug))} `;
      checks.push(...criteria.map((c) => matchCriterion(o, text, c)));
      if (criteria.every((c) => mentions(text, c))) result.named.add(o);
    }
    if (filters.nacionalidad) checks.push(matchNationality(o, filters.nacionalidad));
    if (filters.nivel) checks.push(matchList(o.levels, filters.nivel));
    if (filters.area) checks.push(matchList(o.areas, filters.area, "todas"));
    if (filters.financiacion) checks.push(o.funding ? o.funding === filters.financiacion : null);

    if (checks.includes(false)) continue;
    (checks.includes(null) ? result.unconfirmed : result.matches).push(o);
  }
  return result;
}
