import "server-only";
import { getCountries } from "@/lib/data/countries";
import { getGuides } from "@/lib/data/guides";
import { getOpportunities } from "@/lib/data/opportunities";
import { getStories } from "@/lib/data/stories";
import { NATIONALITIES, nationalityPath } from "@/lib/nationalities";

/** A new section has to be added here to be counted. */
const SECTIONS: [string, string][] = [
  ["/", "Inicio"],
  ["/becas", "Buscador de becas"],
  ["/oportunidades", "Todas las oportunidades"],
  ["/guias", "Guías"],
  ["/recursos", "Recursos"],
  ["/maleta", "Maleta para postular"],
  ["/historias", "Historias"],
  ["/sobre-pam", "Sobre nosotros"],
  ["/guardadas", "Becas guardadas"],
  ["/trabajo", "Trabajo"],
  ["/migracion", "Migración"],
  ["/contacto", "Contacto"],
  ["/prensa", "Prensa"],
  ["/privacidad", "Privacidad"],
  ["/aviso-legal", "Aviso legal"],
  ["/suscripcion-confirmada", "Suscripción confirmada"],
];

/** Every page that can be counted, by address, with the name the panel shows. Anything else is made up. */
export async function getPages(): Promise<Map<string, string>> {
  const [opportunities, countries, guides, stories] = await Promise.all([
    getOpportunities(),
    getCountries(),
    getGuides(),
    getStories(),
  ]);
  return new Map([
    ...SECTIONS,
    ...NATIONALITIES.map((n): [string, string] => [nationalityPath(n.name), `Becas para ${n.plural}`]),
    ...opportunities.map((o): [string, string] => [`/oportunidades/${o.slug}`, o.title]),
    ...countries.map((c): [string, string] => [`/paises/${c.slug}`, `País: ${c.name}`]),
    ...guides.map((g): [string, string] => [`/guias/${g.slug}`, g.title]),
    ...stories.map((s): [string, string] => [`/historias/${s.slug}`, s.headline]),
  ]);
}
