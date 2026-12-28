"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { OpportunityRow } from "./opportunity-row";
import { ResultsHeader } from "./results-header";
import { rememberResults } from "@/lib/last-results";
import { findSimilarActive, isActiveOrClosing, isSingleNationality, sortByUrgency } from "@/lib/lifecycle";
import { NATIONALITIES, nationalityName } from "@/lib/nationalities";
import {
  filtersToQuery,
  parseFilters,
  searchOpportunities,
  STATUS_OPTIONS,
  type FilterKey,
  type Filters,
} from "@/lib/search";
import { asksForField } from "@/lib/search-terms";
import {
  AREA_LABEL,
  CATEGORY_LABEL,
  FUNDING_LABEL,
  LEVEL_LABEL,
  type Country,
  type Opportunity,
  type OpportunityCategory,
} from "@/lib/types";

type Option = { value: string; label: string };
type Field = { key: FilterKey; label: string; any: string; options: Option[] };

const toOptions = (labels: Record<string, string>): Option[] =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));

/** Facets that only becas carry; dropped when another category is selected. */
const GRANT_ONLY: FilterKey[] = ["nacionalidad", "nivel", "area", "financiacion"];

/** On the route, the filters that are in view without opening the panel. */
const SHOWN_ELSEWHERE = new Set<FilterKey>(["nacionalidad", "nivel", "pais", "area"]);

const PAGE_SIZE = 20;
/** On the route, a first handful that can be read whole before "Qué hacer ahora". */
const ROUTE_PAGE_SIZE = 6;
/** How many rows are open, in the address so that coming back to the list finds them again. */
const SHOWN_PARAM = "ver";

const QUICK = "h-11 rounded-xl border-[1.5px] border-navy font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-navy-light";

type Props = {
  opportunities: Opportunity[];
  countries: Country[];
  /** Locks the explorer to one category and hides its selector. */
  lockedCategory?: OpportunityCategory;
  /** Presents the results as the third stop of the route, with this beside the list. */
  nextSteps?: ReactNode;
};

/** Pages pass a `key` built from the URL so that following a link to other filters resets this state. */
export function OpportunitiesExplorer({ opportunities, countries, lockedCategory, nextSteps }: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<Filters>(() => parseFilters(Object.fromEntries(searchParams)));
  const [panelOpen, setPanelOpen] = useState(false);
  const [visaOnly, setVisaOnly] = useState(false);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const pageSize = nextSteps ? ROUTE_PAGE_SIZE : PAGE_SIZE;
  const [visible, setVisible] = useState(() => Math.max(pageSize, Number(searchParams.get(SHOWN_PARAM)) || 0));
  const [showUnconfirmed, setShowUnconfirmed] = useState(false);

  const category = lockedCategory ?? filters.categoria;
  const countryBySlug = useMemo(() => new Map(countries.map((c) => [c.slug, c])), [countries]);

  function apply(next: Filters, shown = pageSize) {
    setFilters(next);
    setVisible(shown);
    const query = [filtersToQuery(next), shown > pageSize ? `${SHOWN_PARAM}=${shown}` : ""].filter(Boolean).join("&");
    // Keeps the URL shareable without asking the server for the page again.
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  }

  useEffect(() => {
    const query = searchParams.toString();
    rememberResults(query ? `${pathname}?${query}` : pathname);
  }, [pathname, searchParams]);

  function setFilter(key: FilterKey, value: string) {
    const next = { ...filters, [key]: value || undefined };
    if (key === "categoria" && value !== "beca") for (const k of GRANT_ONLY) delete next[k];
    apply(next);
  }

  function clearAll() {
    setVisaOnly(false);
    setRemoteOnly(false);
    apply({});
  }

  const { matches, unconfirmed, suggestions, byArea } = useMemo(() => {
    const pool = opportunities.filter((o) => (!visaOnly || o.visaSponsorship) && (!remoteOnly || o.remote));
    const result = searchOpportunities(pool, countries, { ...filters, categoria: category });
    // What names the search goes first. Then, for someone who hasn't said where
    // they are from, what is open to more than one country.
    const rank = (o: Opportunity) =>
      (filters.q && !result.named.has(o) ? 2 : 0) + (!filters.nacionalidad && isSingleNationality(o) ? 1 : 0);
    const order = (list: Opportunity[]) => sortByUrgency(list).sort((a, b) => rank(a) - rank(b));

    let suggestions: Opportunity[] = [];
    if (result.matches.length + result.unconfirmed.length === 0) {
      const { nacionalidad, nivel } = filters;
      for (const wider of [{ ...filters, q: undefined }, { nacionalidad, nivel }, {}]) {
        suggestions = order(searchOpportunities(pool, countries, { ...wider, categoria: category }).matches).slice(0, ROUTE_PAGE_SIZE);
        if (suggestions.length > 0) break;
      }
    }
    return {
      matches: order(result.matches),
      unconfirmed: order(result.unconfirmed),
      suggestions,
      byArea: asksForField(filters.q) && result.matches.some((o) => !result.named.has(o)),
    };
  }, [opportunities, countries, filters, category, visaOnly, remoteOnly]);

  const fields = useMemo(() => {
    const inScope = opportunities.filter((o) => !category || o.category === category);
    const used = new Set(inScope.map((o) => o.countrySlug));
    const list: Field[] = [];
    if (!lockedCategory) {
      list.push({ key: "categoria", label: "Categoría", any: "Todas", options: toOptions(CATEGORY_LABEL) });
    }
    if (category === "beca") {
      list.push({
        key: "nacionalidad",
        label: "Tu nacionalidad",
        any: "Cualquiera",
        options: NATIONALITIES.map((n) => ({ value: n.code, label: n.name })),
      });
    }
    list.push({
      key: "pais",
      label: "Destino",
      any: "Todos los países",
      options: countries
        .filter((c) => used.has(c.slug) || c.slug === filters.pais)
        .map((c) => ({ value: c.slug, label: c.name })),
    });
    if (category === "beca") {
      const areas = Object.fromEntries(Object.entries(AREA_LABEL).filter(([value]) => value !== "todas"));
      list.push(
        { key: "nivel", label: "Nivel académico", any: "Todos", options: toOptions(LEVEL_LABEL) },
        { key: "area", label: "Área de estudio", any: "Todas", options: toOptions(areas) },
        { key: "financiacion", label: "Financiación", any: "Cualquiera", options: toOptions(FUNDING_LABEL) },
      );
    }
    return list;
  }, [opportunities, countries, category, lockedCategory, filters.pais]);

  const activeChips: { key: FilterKey; label: string }[] = [
    ...(filters.q ? [{ key: "q" as const, label: `“${filters.q}”` }] : []),
    ...fields.flatMap((f) => {
      const value = filters[f.key];
      if (!value) return [];
      const label = f.options.find((o) => o.value === value)?.label ?? value;
      return [{ key: f.key, label }];
    }),
    ...(filters.estado
      ? [{ key: "estado" as const, label: STATUS_OPTIONS.find((s) => s.value === filters.estado)?.label ?? filters.estado }]
      : []),
  ];
  const hasFilters = activeChips.length > 0 || visaOnly || remoteOnly;

  const renderRow = (o: Opportunity) => (
    <OpportunityRow
      key={o.slug}
      opportunity={o}
      country={countryBySlug.get(o.countrySlug)}
      showCategory={!lockedCategory}
      headingLevel="h2"
      similar={isActiveOrClosing(o) ? [] : findSimilarActive(o, opportunities)}
    />
  );

  const fullFunding = useMemo(
    () => searchOpportunities(opportunities, countries, { ...filters, categoria: category, financiacion: "completa" }).matches.length,
    [opportunities, countries, filters, category],
  );
  const fullOnly = filters.financiacion === "completa";

  const quickFilters = (
    <div className="flex flex-wrap gap-2">
      {fullFunding > 0 || fullOnly ? (
        <button
          type="button"
          aria-pressed={fullOnly}
          onClick={() => setFilter("financiacion", fullOnly ? "" : "completa")}
          className={`${QUICK} cursor-pointer px-3 ${fullOnly ? "bg-navy text-paper" : "hover:bg-surface-2"}`}
        >
          Beca completa ({fullFunding})
        </button>
      ) : null}
      {fields
        .filter((f) => f.key === "pais" || f.key === "area")
        .map((f) => {
          const label = f.key === "pais" ? "Destino" : "Área";
          const chosen = f.options.find((o) => o.value === filters[f.key])?.label;
          return (
            <div key={f.key} className={`${QUICK} relative flex items-center gap-2 px-3 ${chosen ? "bg-navy text-paper" : "hover:bg-surface-2"}`}>
              {/* The select covers the button, so it keeps the width of its label and not of the longest option. */}
              <span aria-hidden="true" className="max-w-40 truncate">
                {chosen ?? label}
              </span>
              <span aria-hidden="true" className="text-xs">
                ▾
              </span>
              <select
                aria-label={f.label}
                value={filters[f.key] ?? ""}
                onChange={(e) => setFilter(f.key, e.target.value)}
                className="absolute inset-0 w-full cursor-pointer text-base text-ink opacity-0"
              >
                <option value="">{f.any}</option>
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      <button
        type="button"
        onClick={() => setPanelOpen((open) => !open)}
        aria-expanded={panelOpen}
        aria-controls="explorer-filters"
        className={`${QUICK} cursor-pointer px-3 hover:bg-surface-2`}
      >
        {panelOpen ? "Cerrar" : "Buscar y más filtros"}
      </button>
    </div>
  );

  const searchField = (
    <div>
      <label htmlFor="explorer-q" className="text-sm font-semibold">
        Buscar
      </label>
      <input
        id="explorer-q"
        type="search"
        value={filters.q ?? ""}
        onChange={(e) => setFilter("q", e.target.value)}
        placeholder="Carrera, universidad…"
        className="mt-1.5 w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-base placeholder:text-ink-muted"
      />
    </div>
  );

  // On the route, destination and area are always in view above the list.
  const panelFields = nextSteps ? fields.filter((f) => f.key !== "pais" && f.key !== "area") : fields;
  const filterFields = (
    <>
      {panelFields.map((f) => (
        <div key={f.key}>
          <label htmlFor={`filter-${f.key}`} className="text-sm font-semibold">
            {f.label}
          </label>
          <select
            id={`filter-${f.key}`}
            value={filters[f.key] ?? ""}
            onChange={(e) => setFilter(f.key, e.target.value)}
            className="mt-1 w-full border-b border-line-strong bg-paper py-2.5 text-base"
          >
            <option value="">{f.any}</option>
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      ))}

      <fieldset>
        <legend className="text-sm font-semibold">Estado</legend>
        <div className="mt-2 space-y-1">
          {STATUS_OPTIONS.map((s) => (
            <label key={s.value} className="flex cursor-pointer items-center gap-2.5 py-1">
              <input
                type="radio"
                name="estado"
                checked={(filters.estado ?? "") === s.value}
                onChange={() => setFilter("estado", s.value)}
                className="h-4 w-4 accent-navy"
              />
              {s.label}
            </label>
          ))}
        </div>
      </fieldset>

      {lockedCategory === "trabajo" ? (
        <div className="space-y-2">
          <label className="flex items-center gap-2.5">
            <input
              type="checkbox"
              checked={visaOnly}
              onChange={(e) => setVisaOnly(e.target.checked)}
              className="h-4 w-4 accent-navy"
            />
            Patrocina visa
          </label>
          <label className="flex items-center gap-2.5">
            <input
              type="checkbox"
              checked={remoteOnly}
              onChange={(e) => setRemoteOnly(e.target.checked)}
              className="h-4 w-4 accent-navy"
            />
            100% remoto
          </label>
        </div>
      ) : null}
    </>
  );

  // The route header and the quick filters already show, and let you change, the rest.
  const shownChips = nextSteps ? activeChips.filter((c) => !SHOWN_ELSEWHERE.has(c.key) && !(c.key === "financiacion" && fullOnly)) : activeChips;
  const chips = (
    <>
      {shownChips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={() => setFilter(chip.key, "")}
          aria-label={`Quitar filtro: ${chip.label}`}
          className="py-1 text-sm underline decoration-line-strong underline-offset-4 hover:text-navy-light"
        >
          {chip.label} <span aria-hidden="true">×</span>
        </button>
      ))}
      {hasFilters ? (
        <button type="button" onClick={clearAll} className="py-1 text-sm font-semibold text-navy-light">
          Limpiar todo
        </button>
      ) : null}
    </>
  );

  const remaining = matches.length - visible;
  const next = Math.min(remaining, PAGE_SIZE);
  const results = (
    <>
      {byArea ? (
        <p className="pb-4 text-ink-muted">
          Incluye becas de tu área que no nombran “{filters.q}”. Confirma en cada una que admita tu carrera.
        </p>
      ) : null}
      {matches.slice(0, visible).map(renderRow)}

      {remaining > 0 ? (
        <p className="border-t border-line pt-5">
          <button
            type="button"
            onClick={() => apply(filters, visible + PAGE_SIZE)}
            className="cursor-pointer py-1 font-semibold text-navy-light underline underline-offset-4"
          >
            {next === remaining ? (next === 1 ? "Ver la que falta" : `Ver las otras ${next}`) : `Ver ${next} más`}
          </button>
        </p>
      ) : null}

      {matches.length + unconfirmed.length === 0 ? (
        <div className="border-t border-line py-10">
          <p className="font-display text-2xl">
            {hasFilters
              ? "No encontré nada con esa búsqueda."
              : "Todavía no hay convocatorias publicadas aquí."}
          </p>
          {hasFilters ? (
            <p className="mt-2 max-w-lg text-ink-muted">Prueba con otra palabra o quita algún filtro.{suggestions.length > 0 ? " Mientras tanto, mira estas:" : ""}</p>
          ) : null}
        </div>
      ) : null}

      {suggestions.map(renderRow)}

      {unconfirmed.length > 0 && !(showUnconfirmed || matches.length === 0) ? (
        <p className="mt-3 text-ink-muted">
          {unconfirmed.length === 1 ? "Hay otra que no aclara" : `Hay ${unconfirmed.length} más que no aclaran`} si{" "}
          {filters.nacionalidad ? `admite${unconfirmed.length === 1 ? "" : "n"} a personas de ${nationalityName(filters.nacionalidad)} o si ` : ""}
          cumple{unconfirmed.length === 1 ? "" : "n"} tus filtros.{" "}
          <button
            type="button"
            onClick={() => setShowUnconfirmed(true)}
            className="cursor-pointer font-semibold text-navy-light underline underline-offset-4"
          >
            {unconfirmed.length === 1 ? "Revisarla" : "Revisarlas"}
          </button>
        </p>
      ) : null}

      {unconfirmed.length > 0 && (showUnconfirmed || matches.length === 0) ? (
        <section className="mt-12">
          <h2 className="text-3xl font-medium">También podrían servirte</h2>
          <p className="mb-6 mt-2 max-w-xl text-ink-muted">
            No tengo confirmado si cumplen todos tus filtros
            {filters.nacionalidad ? `, por ejemplo si admiten a personas de ${nationalityName(filters.nacionalidad)}` : ""}.
            Compruébalo en la fuente oficial.
          </p>
          {unconfirmed.map(renderRow)}
        </section>
      ) : null}
    </>
  );

  const count = (
    <p role="status" className="font-data text-ink-muted">
      {matches.length} resultado{matches.length === 1 ? "" : "s"}
    </p>
  );

  if (nextSteps) {
    return (
      <>
        <ResultsHeader filters={filters} total={matches.length} />
        <div className="mx-auto grid max-w-page gap-x-20 px-6 pt-6 lg:grid-cols-[minmax(0,1fr)_21.875rem] lg:pt-11">
          <div>
            <div className="pb-5">
              {quickFilters}
              <div className="sr-only">{count}</div>
            </div>
            <div id="explorer-filters" hidden={!panelOpen} className="mb-6 rounded-2xl bg-surface-2 p-6">
              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {searchField}
                {filterFields}
              </div>
            </div>
            {shownChips.length > 0 ? <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pb-4">{chips}</div> : null}
            {results}
          </div>

          {/* On phones the way forward stays in reach until the steps themselves come into view. */}
          <a
            href="#que-hacer"
            className="sticky bottom-0 z-20 -mx-6 mt-8 flex items-center justify-between bg-sun px-6 py-3 leading-snug text-navy-deep lg:hidden"
          >
            <strong className="text-lg">Qué hacer ahora</strong>
            <span aria-hidden="true" className="text-2xl font-bold">
              ↓
            </span>
          </a>
          <aside className="-mx-6 lg:sticky lg:top-24 lg:mx-0 lg:self-start">{nextSteps}</aside>
        </div>
      </>
    );
  }

  return (
    <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        {searchField}
        <button
          type="button"
          onClick={() => setPanelOpen((open) => !open)}
          aria-expanded={panelOpen}
          aria-controls="explorer-filters"
          className="mt-3 flex w-full items-center justify-between border border-navy-light px-4 py-3 font-semibold text-navy-light lg:hidden"
        >
          <span>Filtros{activeChips.length > 0 ? ` (${activeChips.length})` : ""}</span>
          <span aria-hidden="true">{panelOpen ? "−" : "+"}</span>
        </button>
        <div id="explorer-filters" className={`${panelOpen ? "block" : "hidden"} mt-6 space-y-5 lg:block`}>
          {filterFields}
        </div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-5">
          <div className="mr-auto">{count}</div>
          {chips}
        </div>
        {results}
      </div>
    </div>
  );
}
