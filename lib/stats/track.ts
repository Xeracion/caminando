import type { StatsEvent } from "./events";

let enabled = false;

/** Called by the visit counter, which is only on the page when statistics are on. */
export function enableTracking() {
  enabled = true;
}

export function track(event: StatsEvent) {
  if (enabled) navigator.sendBeacon?.("/api/visitas", JSON.stringify(event));
}
