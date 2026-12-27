export function isValidDate(dateString?: string): boolean {
  if (!dateString) return false;
  const date = new Date(`${dateString}T23:59:59`);
  return !Number.isNaN(date.getTime());
}

/** "31 ene", with the year only when it isn't this one or the next. */
export function formatShortDate(dateString: string, today: Date = new Date()): string {
  const date = new Date(`${dateString}T00:00:00`);
  const yearsAhead = date.getFullYear() - today.getFullYear();
  const year = yearsAhead === 0 || yearsAhead === 1 ? undefined : ("numeric" as const);
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", year }).format(date);
}

export function formatClosingDate(dateString?: string): string {
  if (!isValidDate(dateString)) return "";
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric" }).format(date);
}
