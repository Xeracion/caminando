export type OpportunityCategory = "beca" | "trabajo" | "migracion";

export type SourceTier = "A" | "B" | "C";

/** Migration pathway type — how the doc groups /migracion instead of a search. */
export type MigrationRoute = "estudio-residencia" | "trabajo-residencia" | "rentas-pasivas" | "reunificacion-familiar";

export interface Country {
  slug: string;
  name: string;
  region: string;
  /** Short editorial line used on hub headers and country cards. */
  tagline: string;
}

/** Loosely typed Portable Text — enough for the blocks built in lib/portable-text.ts. */
export type PortableTextBlock = { _type: string } & Record<string, unknown>;

export type StudyLevel = "pregrado" | "maestria" | "doctorado" | "investigacion" | "curso";

export type StudyArea =
  | "todas"
  | "ingenieria"
  | "ciencias"
  | "salud"
  | "sociales"
  | "negocios"
  | "derecho"
  | "artes"
  | "educacion"
  | "ambiente";

export type FundingType = "completa" | "parcial";

export type ManualStatus = "abierta" | "proxima" | "cerrada";

export interface Opportunity {
  slug: string;
  category: OpportunityCategory;
  countrySlug: string;
  title: string;
  /** Rich text — supports bold, bullet/numbered lists and a justified paragraph style. */
  summary: PortableTextBlock[];
  level?: string;
  fundingNote?: string;
  /** Where to apply, or the official source for a migración guide. Card hides its button when absent. */
  applicationUrl?: string;
  /**
   * ISO date (YYYY-MM-DD). Drives the lifecycle engine — never remove a closed
   * entry. Omit for evergreen "migracion" guides and use lastReviewed instead.
   */
  closingDate?: string;
  /** ISO date of the last editorial review, for evergreen migration guides. */
  lastReviewed?: string;
  /** Only for category "trabajo". */
  visaSponsorship?: boolean;
  remote?: boolean;
  /** Only for category "migracion". */
  route?: MigrationRoute;
  sourceName: string;
  sourceTier: SourceTier;

  /**
   * Structured facets. All optional: an entry that leaves one empty is
   * "unconfirmed" for that filter, never assumed to match (see lib/search.ts).
   */
  levels?: StudyLevel[];
  areas?: StudyArea[];
  funding?: FundingType;
  /** Open to every Latin American nationality. */
  openToLatam?: boolean;
  /** ISO codes from lib/nationalities.ts, when only some nationalities qualify. */
  nationalities?: string[];
  openingDate?: string;
  /** Used only when the dates don't settle the status. */
  manualStatus?: ManualStatus;
  /** Free text for calls without one single date, e.g. "Cada universidad fija su plazo". */
  deadlineNote?: string;
  /** ISO date when someone last checked this entry against its official source. */
  lastVerified?: string;
  officialUrl?: string;
  benefits?: string[];
  requirements?: string[];
  documents?: string[];
  /** Pam's own advice on this call. Only her words, never drafted for her. */
  pamNote?: string;
  /** Set when reading: its details are left out here and only open for subscribers. */
  reserved?: boolean;
}

/** The part of a reserved grant that subscribers get. */
export type ReservedDetails = Pick<
  Opportunity,
  "fundingNote" | "benefits" | "requirements" | "documents" | "pamNote" | "officialUrl" | "sourceName"
> & { applyUrl?: string };

export interface Guide {
  slug: string;
  title: string;
  dek: string;
  updated?: string;
  /** Pam has read and stands behind it; adds her byline. Set only when she has said so. */
  reviewedByPam?: boolean;
  body: PortableTextBlock[];
}

export interface Story {
  slug: string;
  headline: string;
  dek: string;
  countrySlug: string;
  originCountry: string;
  theme: string;
  readingMinutes: number;
  imageUrl?: string;
  imageAlt?: string;
  /** CSS object-position that keeps the person in view when the photo is cropped to the share image. */
  imagePosition?: string;
  body?: PortableTextBlock[];
}

export interface PageHeaderCopy {
  eyebrow?: string;
  title?: string;
  dek?: string;
}

export interface TimelineEntry {
  year: string;
  text: string;
}

export interface SiteSettings {
  heroImageUrl?: string;
  heroImageAlt?: string;
  founderImageUrl?: string;
  founderImageAlt?: string;
  quickAccessEstudiarImageUrl?: string;
  quickAccessEstudiarImageAlt?: string;
  quickAccessTrabajarImageUrl?: string;
  quickAccessTrabajarImageAlt?: string;
  quickAccessMigrarImageUrl?: string;
  quickAccessMigrarImageAlt?: string;
  quickAccessHistoriasImageUrl?: string;
  quickAccessHistoriasImageAlt?: string;

  heroHeadline?: string;
  heroSubheadline?: string;

  aboutTeaserEyebrow?: string;
  aboutTeaserTitle?: string;
  aboutTeaserBody1?: string;
  aboutTeaserBody2?: string;
  aboutTeaserLinkLabel?: string;

  aboutPageEyebrow?: string;
  aboutPageTitle?: string;
  aboutPageIntro?: string;
  aboutPageMission?: string;
  aboutPageCtaLabel?: string;

  oportunidadesHeader?: PageHeaderCopy;
  becasHeader?: PageHeaderCopy;
  trabajoHeader?: PageHeaderCopy;
  migracionHeader?: PageHeaderCopy;
  historiasHeader?: PageHeaderCopy;
  contactoHeader?: PageHeaderCopy;
  prensaHeader?: PageHeaderCopy;

  headerCtaLabel?: string;
  newsletterTitle?: string;
  newsletterBody?: string;
  footerTagline?: string;
}

export const CATEGORY_LABEL: Record<OpportunityCategory, string> = {
  beca: "Beca",
  trabajo: "Trabajo",
  migracion: "Migración",
};

export const LEVEL_LABEL: Record<StudyLevel, string> = {
  pregrado: "Pregrado",
  maestria: "Maestría",
  doctorado: "Doctorado",
  investigacion: "Investigación",
  curso: "Curso o formación",
};

export const AREA_LABEL: Record<StudyArea, string> = {
  todas: "Todas las áreas",
  ingenieria: "Ingeniería y tecnología",
  ciencias: "Ciencias",
  salud: "Salud",
  sociales: "Ciencias sociales y humanidades",
  negocios: "Economía y negocios",
  derecho: "Derecho y ciencias políticas",
  artes: "Artes y diseño",
  educacion: "Educación",
  ambiente: "Medio ambiente",
};

export const FUNDING_LABEL: Record<FundingType, string> = {
  completa: "Beca completa",
  parcial: "Beca parcial",
};

export const CATEGORY_HUB_PATH: Record<OpportunityCategory, string> = {
  beca: "/becas",
  trabajo: "/trabajo",
  migracion: "/migracion",
};

export const ROUTE_LABEL: Record<MigrationRoute, string> = {
  "estudio-residencia": "De estudio a residencia",
  "trabajo-residencia": "De trabajo a residencia",
  "rentas-pasivas": "Por rentas pasivas o inversión",
  "reunificacion-familiar": "Reunificación familiar",
};

export const ROUTE_DESCRIPTION: Record<MigrationRoute, string> = {
  "estudio-residencia": "Empiezas con un permiso de estudios y lo encadenas hasta la residencia permanente.",
  "trabajo-residencia": "Una oferta de empleo calificado es la puerta de entrada a un estatus migratorio estable.",
  "rentas-pasivas": "Para quienes pueden demostrar ingresos o ahorros propios, sin necesidad de un empleador.",
  "reunificacion-familiar": "Migras a partir de un vínculo familiar directo con alguien que ya reside en el país.",
};
