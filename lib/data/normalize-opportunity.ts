import { stegaClean } from "next-sanity";
import type { Opportunity, StudyLevel } from "../types";
import { normalizeSummary } from "../portable-text";
import { normalizeText } from "../search";

const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function slugify(text: string): string {
  return normalizeText(text)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

/** Entries created before the structured `levels` field only have free text such as "Pregrado y Maestría". */
function levelsFromText(text = ""): StudyLevel[] {
  const t = normalizeText(text);
  const levels: StudyLevel[] = [];
  if (/pregrado|grado universitario|licenciatura/.test(t)) levels.push("pregrado");
  if (/maestria|master/.test(t)) levels.push("maestria");
  if (/doctorado|phd/.test(t)) levels.push("doctorado");
  if (/diplomado|curso|formacion|experto/.test(t)) levels.push("curso");
  return levels;
}

/** Makes any CMS entry safe to render, including ones that predate the current fields. */
export function normalizeOpportunity(raw: Opportunity): Opportunity {
  // GROQ returns null for empty fields; the app layer only deals in undefined.
  const o = Object.fromEntries(Object.entries(raw).filter(([, v]) => v !== null)) as unknown as Opportunity;
  const slug = stegaClean(o.slug);
  const slugIsUrl = /^https?:\/\//.test(slug);

  return {
    ...o,
    // Some entries have the official link typed into the slug, which breaks
    // their detail page: build the address from the title and keep the link.
    slug: VALID_SLUG.test(slug) ? slug : slugify(stegaClean(o.title)),
    officialUrl: o.officialUrl ?? (slugIsUrl ? slug : undefined),
    summary: normalizeSummary(o.summary),
    // Values the code compares against must not carry preview-mode markers.
    category: stegaClean(o.category),
    route: stegaClean(o.route),
    levels: o.levels?.length ? stegaClean(o.levels) : levelsFromText(stegaClean(o.level)),
    areas: stegaClean(o.areas),
    funding: stegaClean(o.funding),
    nationalities: stegaClean(o.nationalities),
    manualStatus: stegaClean(o.manualStatus),
  };
}
