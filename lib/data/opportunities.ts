import { cache } from "react";
import type { Opportunity } from "../types";
import { getSanity } from "../sanity/client";
import { opportunitiesQuery } from "../sanity/queries";
import { normalizeOpportunity } from "./normalize-opportunity";
import { seedOpportunities } from "./seed/opportunities";
import { researchedGrants } from "./seed/researched-grants";

const verifiedBySlug = new Map(seedOpportunities.map((o) => [o.slug, o]));

/** Fills only the fields the CMS entry leaves empty with the ones verified in the repo. */
function withVerifiedDetails(entry: Opportunity): Opportunity {
  const verified = verifiedBySlug.get(entry.slug);
  if (!verified) return entry;
  const filled = Object.entries(entry).filter(([, v]) => v !== undefined && !(Array.isArray(v) && v.length === 0));
  return { ...verified, ...Object.fromEntries(filled) };
}

/** Cached per request — see lib/data/countries.ts for why. */
export const getOpportunities = cache(async (): Promise<Opportunity[]> => {
  const sanity = await getSanity();
  if (!sanity) return seedOpportunities;
  try {
    const opportunities = await sanity.client.fetch<Opportunity[]>(opportunitiesQuery, {}, sanity.fetchOptions);
    if (opportunities.length === 0) return seedOpportunities;
    const published = opportunities.map((o) => withVerifiedDetails(normalizeOpportunity(o)));
    const inCms = new Set(published.map((o) => o.slug));
    return [...published, ...researchedGrants.filter((g) => !inCms.has(g.slug))];
  } catch {
    return seedOpportunities;
  }
});

export async function getOpportunity(slug: string): Promise<Opportunity | undefined> {
  const opportunities = await getOpportunities();
  return opportunities.find((o) => o.slug === slug);
}

export async function getOpportunitiesByCountry(countrySlug: string): Promise<Opportunity[]> {
  const opportunities = await getOpportunities();
  return opportunities.filter((o) => o.countrySlug === countrySlug);
}
