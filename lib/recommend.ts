import { formatShortDate } from "./dates";
import { getLifecycle } from "./lifecycle";
import { findNationality, nationalityName, nationalityPlural } from "./nationalities";
import { searchOpportunities, type RawSearchParams } from "./search";
import { AREA_LABEL, LEVEL_LABEL, type Opportunity, type StudyArea, type StudyLevel } from "./types";

/** What someone answers on the home page. Keys double as the URL parameters, shared with the directory. */
export interface Profile {
  nacionalidad: string;
  nivel: StudyLevel;
  /** Missing when they haven't decided yet. */
  area?: StudyArea;
}

export interface Recommendation {
  opportunity: Opportunity;
  /** Why it fits, only from what the entry states. */
  reasons: string[];
  /** What the profile doesn't settle and the reader has to check. */
  checks: string[];
}

const MAX_RESULTS = 5;
/** With fewer than this, grants that leave a facet unstated come in, and say so. */
const MIN_RESULTS = 3;
const MAX_PER_COUNTRY = 2;
const MAX_RESERVED = 1;
/** How many a reader sees whole before leaving an email. The rest open for subscribers. */
const OPEN_RESULTS = 2;
/** Closer than this there is no time to gather the documents. */
const TIGHT_DAYS = 10;

export const AREA_OPTIONS = (Object.keys(AREA_LABEL) as StudyArea[]).filter((a) => a !== "todas");

/** Undefined unless country and level are real options, so nothing else gets past this point. */
export function parseProfile(params: RawSearchParams | Record<string, unknown>): Profile | undefined {
  // The country is typed, so it can arrive by name.
  const nacionalidad = typeof params.nacionalidad === "string" ? findNationality(params.nacionalidad)?.code : undefined;
  const nivel = (Object.keys(LEVEL_LABEL) as StudyLevel[]).find((l) => l === params.nivel);
  if (!nacionalidad || !nivel) return undefined;
  return { nacionalidad, nivel, area: AREA_OPTIONS.find((a) => a === params.area) };
}

export function profileQuery({ nacionalidad, nivel, area }: Profile): string {
  return new URLSearchParams({ nacionalidad, nivel, ...(area ? { area } : {}) }).toString();
}

export function describeProfile({ nacionalidad, nivel, area }: Profile): string {
  return [nationalityName(nacionalidad), LEVEL_LABEL[nivel], area && AREA_LABEL[area]].filter(Boolean).join(" · ");
}

const LIVES_IN_SPAIN = /residente en España|residir en España/;
/** Conditions about the person that the three questions don't cover. */
const PERSONAL = /mujer|\bedad\b|\d+ años|menos de \d+|resid|\bvivir\b|experiencia|inglés|IELTS|TOEFL/i;

const requiresSpain = (o: Opportunity) =>
  o.requirements?.some((r) => LIVES_IN_SPAIN.test(r) && !/No hace falta/.test(r)) ?? false;

function score(o: Opportunity, { area }: Profile, today: Date): number {
  const { status, daysLeft } = getLifecycle(o, today);
  let points = 0;
  if (area && o.areas?.includes(area)) points += 3;
  else if (area && o.areas?.includes("todas")) points += 2;
  if (o.funding === "completa") points += 4;
  else if (o.funding === "parcial") points += 1;
  if (status === "abierta") points += 2;
  else if (status === "por-cerrar") points += daysLeft! < TIGHT_DAYS ? -4 : 2;
  else if (status === "proxima") points += 1;
  if (daysLeft !== undefined) points += 1;
  // The three questions don't say who lives in Spain or who is a woman, so these leave their place to grants for anyone.
  if (requiresSpain(o)) points -= 5;
  if (o.requirements?.some((r) => /mujer/i.test(r)) || /mujer/i.test(o.title)) points -= 5;
  return points;
}

function explain(o: Opportunity, { nacionalidad, nivel, area }: Profile): Omit<Recommendation, "opportunity"> {
  const people = nationalityPlural(nacionalidad);
  const reasons: string[] = [];
  const checks: string[] = [];

  if (o.openToLatam || o.nationalities?.includes(nacionalidad)) reasons.push(`Acepta a ${people}`);
  else checks.push(`La página oficial no aclara si acepta a ${people}.`);

  if (o.levels?.includes(nivel)) {
    const field = !area ? "" : o.areas?.includes(area) ? ` en ${AREA_LABEL[area].toLowerCase()}` : o.areas?.includes("todas") ? " en cualquier área" : "";
    reasons.push(`${LEVEL_REASON[nivel]}${field}`);
  } else checks.push("La página oficial no aclara el nivel de estudios.");
  if (area && !o.areas?.length) checks.push(`La página oficial no aclara si incluye ${AREA_LABEL[area].toLowerCase()}.`);

  if (o.funding === "completa") reasons.push(o.fundingNote ? `Beca completa: ${lowerFirst(o.fundingNote)}` : "Es una beca completa");
  else if (o.funding === "parcial") reasons.push(o.fundingNote ? `Ayuda parcial: ${lowerFirst(o.fundingNote)}` : "Es una ayuda parcial");

  checks.push(...(o.requirements ?? []).filter((r) => PERSONAL.test(r)).slice(0, 2));
  return { reasons, checks };
}

const LEVEL_REASON: Record<StudyLevel, string> = {
  pregrado: "Sirve para un pregrado",
  maestria: "Sirve para una maestría",
  doctorado: "Sirve para un doctorado",
  investigacion: "Sirve para investigar",
  curso: "Sirve para un curso o formación",
};

/** "Matrícula y viaje" → "matrícula y viaje", leaving acronyms as they are. */
const lowerFirst = (text: string) => (/^\p{Lu}\p{Ll}/u.test(text) ? text[0].toLowerCase() + text.slice(1) : text);

function pick(candidates: Opportunity[], chosen: Opportunity[], limit: number) {
  for (const o of candidates) {
    if (chosen.length >= limit) return;
    if (o.reserved && chosen.filter((c) => c.reserved).length >= MAX_RESERVED) continue;
    if (o.countrySlug !== "varios-paises" && chosen.filter((c) => c.countrySlug === o.countrySlug).length >= MAX_PER_COUNTRY) continue;
    chosen.push(o);
  }
}

/**
 * The three to five current grants that best fit a profile. Plain rules: a grant that rules the
 * person out never appears, and one that doesn't say something is only used to reach three.
 */
export function recommend(opportunities: Opportunity[], profile: Profile, today: Date = new Date()): Recommendation[] {
  const { matches, unconfirmed } = searchOpportunities(opportunities, [], { categoria: "beca", ...profile }, today);
  // The search also calls unconfirmed a call without dates; here that only lowers its place.
  const rank = (list: Opportunity[]) =>
    [...list].sort(
      (a, b) => score(b, profile, today) - score(a, profile, today) || (a.closingDate ?? "9999").localeCompare(b.closingDate ?? "9999"),
    );
  const chosen: Opportunity[] = [];
  pick(rank(matches), chosen, MAX_RESULTS);
  pick(rank(unconfirmed), chosen, MIN_RESULTS);
  return chosen.map((opportunity) => ({ opportunity, ...explain(opportunity, profile) }));
}

/** Which of them anyone sees whole. "Becas de ventanilla" are never among those. */
export function openToAll(recommendations: Recommendation[]): Recommendation[] {
  return recommendations.filter((r) => !r.opportunity.reserved).slice(0, OPEN_RESULTS);
}

/** One line per grant for the email: "Beca X (cierra el 31 ene)". */
export function recommendationLine({ opportunity: o }: Recommendation, today: Date = new Date()): string {
  const { status } = getLifecycle(o, today);
  if (status === "proxima") return o.openingDate ? `${o.title} (abre el ${formatShortDate(o.openingDate)})` : `${o.title} (aún no abre)`;
  return o.closingDate ? `${o.title} (cierra el ${formatShortDate(o.closingDate)})` : o.title;
}
