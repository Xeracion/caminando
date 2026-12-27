import { cache } from "react";
import type { Country } from "../types";
import { getSanity } from "../sanity/client";
import { countriesQuery } from "../sanity/queries";
import { seedCountries } from "./seed/countries";
import { researchedGrants } from "./seed/researched-grants";

/**
 * Cached per request — every call site (header, footer, cards, hubs) shares
 * the same single fetch instead of hitting Sanity once per component.
 * Falls back to the local seed list until Sanity is configured or has no
 * countries published yet.
 */
export const getCountries = cache(async (): Promise<Country[]> => {
  const sanity = await getSanity();
  if (!sanity) return seedCountries;
  try {
    const countries = await sanity.client.fetch<Country[]>(countriesQuery, {}, sanity.fetchOptions);
    if (countries.length === 0) return seedCountries;
    // Destinations of the grants published from the repo (see seed/researched-grants.ts).
    const known = new Set(countries.map((c) => c.slug));
    const needed = new Set(researchedGrants.map((g) => g.countrySlug));
    return [...countries, ...seedCountries.filter((c) => needed.has(c.slug) && !known.has(c.slug))];
  } catch {
    // Sanity unreachable or misconfigured (wrong project ID, network down) — never break the site over it.
    return seedCountries;
  }
});

export async function getCountry(slug: string): Promise<Country | undefined> {
  const countries = await getCountries();
  return countries.find((c) => c.slug === slug);
}
