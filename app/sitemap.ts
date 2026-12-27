import type { MetadataRoute } from "next";
import { getCountries } from "@/lib/data/countries";
import { isLegalPublished } from "@/lib/legal";
import { getStories } from "@/lib/data/stories";
import { getGuides } from "@/lib/data/guides";
import { NATIONALITIES, nationalityPath } from "@/lib/nationalities";
import { getOpportunities } from "@/lib/data/opportunities";

const SITE_URL = "https://caminando.lat";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [countries, stories, opportunities, guides] = await Promise.all([
    getCountries(),
    getStories(),
    getOpportunities(),
    getGuides(),
  ]);

  const staticRoutes = [
    "",
    "/oportunidades",
    "/becas",
    "/trabajo",
    "/migracion",
    "/guias",
    "/recursos",
    "/historias",
    "/sobre-pam",
    "/prensa",
    "/contacto",
    ...(isLegalPublished ? ["/privacidad", "/aviso-legal"] : []),
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const countryRoutes = countries.map((c) => ({
    url: `${SITE_URL}/paises/${c.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const storyRoutes = stories.map((s) => ({
    url: `${SITE_URL}/historias/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const opportunityRoutes = opportunities.map((o) => ({
    url: `${SITE_URL}/oportunidades/${o.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const nationalityRoutes = NATIONALITIES.map((n) => ({
    url: `${SITE_URL}${nationalityPath(n.name)}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const guideRoutes = guides.map((g) => ({
    url: `${SITE_URL}/guias/${g.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...nationalityRoutes, ...guideRoutes, ...countryRoutes, ...storyRoutes, ...opportunityRoutes];
}
