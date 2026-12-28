import type { Opportunity } from "./types";
import { formatClosingDate, isValidDate } from "./dates";

/** "consultar": the call has no single date (e.g. each university sets its own). */
export type LifecycleStatus = "abierta" | "por-cerrar" | "proxima" | "cerrada" | "consultar";

export interface LifecycleInfo {
  status: LifecycleStatus;
  label: string;
  /** Whole days until the closing date, for open calls that have one. */
  daysLeft?: number;
}

const DAY_MS = 1000 * 60 * 60 * 24;
const WARN_WINDOW_DAYS = 20;

/**
 * Single source of truth for a call's status. Dates always win, so nothing
 * needs manual archiving; manualStatus only settles calls without dates.
 */
export function getLifecycle(o: Opportunity, today: Date = new Date()): LifecycleInfo {
  const hasClosing = isValidDate(o.closingDate);
  const daysLeft = hasClosing
    ? Math.ceil((new Date(`${o.closingDate}T23:59:59`).getTime() - today.getTime()) / DAY_MS)
    : null;

  if (daysLeft !== null && daysLeft <= 0) return { status: "cerrada", label: "Cerrada" };

  if (isValidDate(o.openingDate) && new Date(`${o.openingDate}T00:00:00`) > today) {
    return { status: "proxima", label: `Abre el ${formatClosingDate(o.openingDate)}` };
  }

  if (daysLeft !== null) {
    if (daysLeft > WARN_WINDOW_DAYS) return { status: "abierta", label: "Abierta", daysLeft: daysLeft - 1 };
    return {
      daysLeft: daysLeft - 1,
      status: "por-cerrar",
      label: daysLeft === 1 ? "Cierra hoy" : daysLeft === 2 ? "Cierra mañana" : `Cierra en ${daysLeft - 1} días`,
    };
  }

  if (o.manualStatus === "abierta") return { status: "abierta", label: "Abierta" };
  if (o.manualStatus === "proxima") return { status: "proxima", label: "Próxima" };
  if (o.manualStatus === "cerrada") return { status: "cerrada", label: "Cerrada" };
  return { status: "consultar", label: "Consultar plazo" };
}

export function isActiveOrClosing(o: Opportunity, today?: Date): boolean {
  if (o.category === "migracion") return true; // evergreen guides never close
  return getLifecycle(o, today).status !== "cerrada";
}

const STATUS_ORDER: Record<LifecycleStatus, number> = {
  "por-cerrar": 0,
  abierta: 1,
  proxima: 2,
  consultar: 3,
  cerrada: 4,
};

/** Soonest deadline first, then upcoming, then calls to check, closed last. */
export function sortByUrgency(opportunities: Opportunity[], today: Date = new Date()): Opportunity[] {
  const status = new Map(opportunities.map((o) => [o, STATUS_ORDER[getLifecycle(o, today).status]]));
  return [...opportunities].sort(
    (a, b) =>
      status.get(a)! - status.get(b)! || (a.closingDate ?? "9999").localeCompare(b.closingDate ?? "9999"),
  );
}

/** Only takes people from one country, so it says little to a reader from any other. */
export function isSingleNationality(o: Opportunity): boolean {
  return !o.openToLatam && o.nationalities?.length === 1;
}

export function findSimilarActive(
  target: Opportunity,
  all: Opportunity[],
  today?: Date,
  limit = 3,
): Opportunity[] {
  const score = (o: Opportunity) =>
    (o.countrySlug === target.countrySlug ? 2 : 0) +
    (o.category === target.category ? 2 : 0) +
    (o.levels?.some((l) => target.levels?.includes(l)) ? 1 : 0) -
    (isSingleNationality(o) && !(isSingleNationality(target) && o.nationalities![0] === target.nationalities![0]) ? 5 : 0);
  return all
    .filter((o) => o.slug !== target.slug && isActiveOrClosing(o, today))
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}
