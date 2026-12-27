import type { Opportunity } from "../types";
import { catalogGrants } from "./seed/catalog-grants";
import { embassyGrants } from "./seed/embassy-grants";
import { researchedGrants } from "./seed/researched-grants";

const opportunities: Opportunity[] = [...embassyGrants, ...researchedGrants, ...catalogGrants];

export async function getOpportunities(): Promise<Opportunity[]> {
  return opportunities;
}

export async function getOpportunity(slug: string): Promise<Opportunity | undefined> {
  return opportunities.find((o) => o.slug === slug);
}

export async function getOpportunitiesByCountry(countrySlug: string): Promise<Opportunity[]> {
  return opportunities.filter((o) => o.countrySlug === countrySlug);
}
