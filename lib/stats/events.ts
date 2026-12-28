/** What the browser reports. Everything else is worked out, and discarded, on the server. */
export type StatsEvent =
  | { type: "pagina"; path: string; arrival?: { referrer: string; campaign: string } }
  | { type: "busqueda"; filters: string[] }
  | { type: "guardada"; slug: string }
  | { type: "oficial"; slug: string };

/** Filters worth counting, from their URL parameter to the name used in the statistics. */
export const COUNTED_FILTERS = {
  nacionalidad: "nacionalidad",
  de: "nacionalidad",
  nivel: "nivel",
  area: "area",
  pais: "destino",
  financiacion: "financiacion",
} as const;
