import type { Guide } from "../types";
import { guides } from "./seed/guides";

export async function getGuides(): Promise<Guide[]> {
  return guides;
}

export async function getGuide(slug: string): Promise<Guide | undefined> {
  return guides.find((g) => g.slug === slug);
}
