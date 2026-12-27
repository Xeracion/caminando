import type { Story } from "../types";
import { stories } from "./seed/stories";

export async function getStories(): Promise<Story[]> {
  return stories;
}

export async function getStory(slug: string): Promise<Story | undefined> {
  return stories.find((s) => s.slug === slug);
}

export async function getStoriesByCountry(countrySlug: string): Promise<Story[]> {
  return stories.filter((s) => s.countrySlug === countrySlug);
}
