import "server-only";
import { getCountries } from "@/lib/data/countries";
import { getGuides } from "@/lib/data/guides";
import { getOpportunities } from "@/lib/data/opportunities";
import { getStories } from "@/lib/data/stories";
import { nationalityName } from "@/lib/nationalities";
import { AREA_LABEL, FUNDING_LABEL, LEVEL_LABEL } from "@/lib/types";
import { daysUntil, today } from "./days";
import { readDays, type Counters } from "./store";

export const PERIODS = [
  { id: "7", days: 7, label: "7 días" },
  { id: "30", days: 30, label: "30 días" },
  { id: "90", days: 90, label: "90 días" },
  { id: "365", days: 365, label: "12 meses" },
];

export type Row = { label: string; value: number };
export type Figure = { label: string; value: number; previous?: number };
export type GrantRow = { slug: string; title: string; views: number; saved: number; official: number };

function addUp(days: Counters[]): Counters {
  const sum: Counters = {};
  for (const day of days) for (const [field, n] of Object.entries(day)) sum[field] = (sum[field] ?? 0) + n;
  return sum;
}

/** Entries of one group ("pais:EC" → "EC"), largest first. */
function group(sum: Counters, name: string): [string, number][] {
  const prefix = `${name}:`;
  return Object.entries(sum)
    .filter(([field]) => field.startsWith(prefix))
    .map(([field, n]): [string, number] => [field.slice(prefix.length), n])
    .sort((a, b) => b[1] - a[1]);
}

const dayLabel = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", timeZone: "UTC" });
const monthLabel = new Intl.DateTimeFormat("es-ES", { month: "short", year: "2-digit", timeZone: "UTC" });

function overTime(days: string[], counters: Counters[]): Row[] {
  const byMonth = days.length > 90;
  const rows = new Map<string, number>();
  days.forEach((day, i) => {
    const label = (byMonth ? monthLabel : dayLabel).format(new Date(`${day}T00:00:00Z`));
    rows.set(label, (rows.get(label) ?? 0) + (counters[i]["total:visitas"] ?? 0));
  });
  return Array.from(rows, ([label, value]) => ({ label, value }));
}

const PAGE_NAMES: Record<string, string> = {
  "/": "Inicio",
  "/becas": "Buscador de becas",
  "/oportunidades": "Todas las oportunidades",
  "/guias": "Guías",
  "/recursos": "Recursos",
  "/historias": "Historias",
  "/sobre-pam": "Sobre nosotros",
  "/guardadas": "Becas guardadas",
  "/trabajo": "Trabajo",
  "/migracion": "Migración",
  "/contacto": "Contacto",
  "/prensa": "Prensa",
  "/privacidad": "Privacidad",
  "/aviso-legal": "Aviso legal",
};

export async function getReport(length: number) {
  const days = daysUntil(today(), length);
  // A year against the year before would mean reading two years on every visit to the panel.
  const previousDays = length > 90 ? [] : daysUntil(days[0], length + 1).slice(0, -1);
  const [all, opportunities, countries, guides, stories] = await Promise.all([
    readDays([...previousDays, ...days]),
    getOpportunities(),
    getCountries(),
    getGuides(),
    getStories(),
  ]);
  const current = all.slice(previousDays.length);
  const sum = addUp(current);
  const previous = addUp(all.slice(0, previousDays.length));
  // Comparing with days when nothing was being counted yet would show growth that isn't real.
  const comparable = previousDays.length > 0 && (all[0]["total:paginas"] ?? 0) > 0;

  const figure = (label: string, field: string): Figure => ({
    label,
    value: sum[field] ?? 0,
    previous: comparable ? (previous[field] ?? 0) : undefined,
  });

  const names: Record<string, string> = { ...PAGE_NAMES };
  for (const o of opportunities) names[`/oportunidades/${o.slug}`] = o.title;
  for (const c of countries) names[`/paises/${c.slug}`] = `País: ${c.name}`;
  for (const g of guides) names[`/guias/${g.slug}`] = g.title;
  for (const s of stories) names[`/historias/${s.slug}`] = s.headline;

  const grants: GrantRow[] = opportunities
    .map((o) => ({
      slug: o.slug,
      title: o.title,
      views: sum[`pagina:/oportunidades/${o.slug}`] ?? 0,
      saved: sum[`guardada:${o.slug}`] ?? 0,
      official: sum[`oficial:${o.slug}`] ?? 0,
    }))
    .filter((g) => g.views + g.saved + g.official > 0)
    .sort((a, b) => b.views - a.views || b.official - a.official || b.saved - a.saved);

  const regions = new Intl.DisplayNames("es", { type: "region" });
  const countryName = new Map(countries.map((c) => [c.slug, c.name]));
  const rows = (name: string, label: (value: string) => string = (value) => value): Row[] =>
    group(sum, name).map(([value, n]) => ({ label: label(value), value: n }));

  return {
    visits: figure("Visitas", "total:visitas"),
    figures: [
      figure("Páginas vistas", "total:paginas"),
      figure("Becas guardadas", "total:guardadas"),
      figure("Clics a la web oficial", "total:oficiales"),
    ],
    isEmpty: Object.keys(sum).length === 0,
    timeline: overTime(days, current),
    grants,
    nationalities: rows("nacionalidad", nationalityName),
    levels: rows("nivel", (v) => LEVEL_LABEL[v as keyof typeof LEVEL_LABEL] ?? v),
    destinations: rows("destino", (v) => countryName.get(v) ?? v),
    areas: rows("area", (v) => AREA_LABEL[v as keyof typeof AREA_LABEL] ?? v),
    funding: rows("financiacion", (v) => FUNDING_LABEL[v as keyof typeof FUNDING_LABEL] ?? v),
    countries: rows("pais", (v) => (v === "ZZ" ? "Sin identificar" : (regions.of(v) ?? v))),
    sources: rows("origen"),
    devices: rows("dispositivo", (v) => (v === "movil" ? "Móvil o tableta" : "Ordenador")),
    pages: rows("pagina", (v) => names[v] ?? v),
  };
}
