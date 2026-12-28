import type { Opportunity, ReservedDetails } from "../types";
import { getLifecycle } from "../lifecycle";
import { isNewsletterEnabled } from "../newsletter";
import { RESERVED_SLUGS } from "./reserved";
import { catalogGrants } from "./seed/catalog-grants";
import { embassyGrants } from "./seed/embassy-grants";
import { researchedGrants } from "./seed/researched-grants";

const opportunities: Opportunity[] = [...embassyGrants, ...researchedGrants, ...catalogGrants];

/** Without a newsletter nobody could subscribe, so nothing is held back. */
function isReserved(o: Opportunity): boolean {
  if (!isNewsletterEnabled || !RESERVED_SLUGS.has(o.slug)) return false;
  const { status } = getLifecycle(o);
  return status !== "por-cerrar" && status !== "cerrada";
}

/** Every page reads grants through here, so what is reserved never reaches the browser by accident. */
function toPublic(o: Opportunity): Opportunity {
  if (!isReserved(o)) return o;
  return {
    ...o,
    reserved: true,
    fundingNote: undefined,
    benefits: undefined,
    requirements: undefined,
    documents: undefined,
    pamNote: undefined,
    officialUrl: undefined,
    applicationUrl: undefined,
  };
}

export async function getOpportunities(): Promise<Opportunity[]> {
  return opportunities.map(toPublic);
}

export async function getOpportunity(slug: string): Promise<Opportunity | undefined> {
  const found = opportunities.find((o) => o.slug === slug);
  return found && toPublic(found);
}

export async function getOpportunitiesByCountry(countrySlug: string): Promise<Opportunity[]> {
  return opportunities.filter((o) => o.countrySlug === countrySlug).map(toPublic);
}

/** What toPublic() holds back. Only for the route that checks the subscription first. */
export function getReservedDetails(slug: string): ReservedDetails | undefined {
  const o = opportunities.find((o) => o.slug === slug);
  if (!o || !RESERVED_SLUGS.has(slug)) return undefined;
  const { fundingNote, benefits, requirements, documents, pamNote, officialUrl, sourceName } = o;
  return { fundingNote, benefits, requirements, documents, pamNote, officialUrl, sourceName, applyUrl: o.applicationUrl ?? officialUrl };
}
