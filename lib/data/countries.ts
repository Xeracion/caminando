import type { Country } from "../types";
import { countries } from "./seed/countries";

export async function getCountries(): Promise<Country[]> {
  return countries;
}

export async function getCountry(slug: string): Promise<Country | undefined> {
  return countries.find((c) => c.slug === slug);
}
