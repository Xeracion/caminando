import type { Opportunity } from "../types";

/**
 * Pam's next webinar, with the details from her "Webinar embajada" project. It leaves the site by itself once it ends.
 * Say "la Embajada y yo", never "becas de la Embajada" (universities award them), and don't use the embassy's emblem.
 */
const NEXT = {
  ends: "2027-01-17T12:00:00+01:00",
  day: "17",
  month: "enero",
  time: "11:00",
  signUpUrl:
    "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=8K_B576jDEKGD1DF6p4dh66VJrZIGGdCppzCYFV7BmBUOTYwSUpMVlVFTlNGQVNKMFQxMlkxM0cyMi4u",
};

export function getNextWebinar(now: Date = new Date()) {
  return now < new Date(NEXT.ends) ? NEXT : null;
}

/** The CDEI grant comes from the embassy's list too, but its page asks for no nationality. */
const CDEI_SLUG = "beca-del-50-para-master-en-gestion-hospitalaria-y-servicios-de-salud";

/** The webinar is for Ecuadorians living in Spain, so only their grants announce it. */
export function announcesWebinar(o: Opportunity): boolean {
  return (o.countrySlug === "espana" && Boolean(o.nationalities?.includes("EC"))) || o.slug === CDEI_SLUG;
}
