/** Pam's next webinar, as she announced it on 2026-12-28. It leaves the site by itself once the day has passed. */
const NEXT = { date: "2027-01-17", day: "17", month: "enero", with: "la Embajada de Ecuador en España" };

export function getNextWebinar(now: Date = new Date()) {
  return now <= new Date(`${NEXT.date}T23:59:59+01:00`) ? NEXT : null;
}
