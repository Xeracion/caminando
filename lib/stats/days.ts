const MADRID = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" });

/** Today in Madrid, as YYYY-MM-DD. */
export function today(): string {
  return MADRID.format(new Date());
}

/** The `count` days that end on `end`, oldest first. */
export function daysUntil(end: string, count: number): string[] {
  const last = Date.parse(`${end}T00:00:00Z`);
  return Array.from({ length: count }, (_, i) => new Date(last - (count - 1 - i) * 86_400_000).toISOString().slice(0, 10));
}
