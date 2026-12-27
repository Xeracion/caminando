export type LegalOwner = {
  name: string;
  /** Required by Spanish law (LSSI art. 10) once the site is an economic activity. */
  taxId?: string;
  address?: string;
  email: string;
};

/**
 * Who answers for the site. Only Pam can provide these details. While this is
 * null, /privacidad and /aviso-legal return 404 in production, the footer does
 * not link them and the newsletter form stays hidden: nobody should hand over
 * an email address without knowing who receives it. `next dev` and the Vercel
 * previews show the drafts, so they can be reviewed and tested.
 */
export const legalOwner: LegalOwner | null = null;

export const isLegalPublished = legalOwner !== null;

export const showsLegalDraft =
  !isLegalPublished && (process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview");

/** Placeholders for the draft, so a missing detail is impossible to overlook. */
const DRAFT_OWNER: LegalOwner = {
  name: "[nombre y apellidos legales]",
  taxId: "[NIF o NIE]",
  address: "[domicilio]",
  email: "[correo de contacto]",
};

export const displayedOwner: LegalOwner = legalOwner ?? DRAFT_OWNER;

/** Date of the last change to either text, as YYYY-MM-DD. */
export const LEGAL_UPDATED = "2026-12-27";
