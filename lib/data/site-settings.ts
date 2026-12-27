import type { SiteSettings } from "../types";

/** Headline copy and photos chosen by Pam. A field left out falls back to the text written in its component. */
const siteSettings: SiteSettings = {
  heroEyebrow: "Tu portal de oportunidades internacionales",
  heroHeadline: "Las oportunidades existen. Te ayudo a encontrarlas.",
  heroImageUrl: "/images/portada.jpg",
  heroImageAlt: "Nubes vistas desde la ventanilla de un avión",
  founderImageUrl: "/images/pam-guerrero.jpg",
  founderImageAlt: "Pam Guerrero con un micrófono en un encuentro de Mediterranean Youth in Action",
  quickAccessEstudiarImageUrl: "/images/estudiar.jpg",
  quickAccessEstudiarImageAlt: "Estudiar en el exterior",
  quickAccessTrabajarImageUrl: "/images/trabajar.jpg",
  quickAccessTrabajarImageAlt: "Trabajar en el extranjero",
  quickAccessMigrarImageUrl: "/images/migrar.jpg",
  quickAccessMigrarImageAlt: "Migrar al exterior",
  quickAccessHistoriasImageUrl: "/images/historias.jpg",
  quickAccessHistoriasImageAlt: "Historias de personas como tú que ahora viven en el exterior",
  oportunidadesHeader: { title: "Tu primera parada" },
};

export async function getSiteSettings(): Promise<SiteSettings> {
  return siteSettings;
}
