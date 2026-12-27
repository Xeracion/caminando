import type { ReactNode } from "react";
import { getCountries } from "@/lib/data/countries";
import { getOpportunities } from "@/lib/data/opportunities";
import { NATIONALITIES } from "@/lib/nationalities";
import type { FilterKey } from "@/lib/search";
import type { StudyLevel } from "@/lib/types";

const LEVEL_IN_SENTENCE: Record<StudyLevel, string> = {
  pregrado: "un pregrado",
  maestria: "una maestría",
  doctorado: "un doctorado",
  investigacion: "una investigación",
  curso: "un curso",
};

function Blank({ name, label, children }: { name: FilterKey; label: string; children: ReactNode }) {
  return (
    <select name={name} aria-label={label} defaultValue="" className="sentence-select">
      {children}
    </select>
  );
}

/**
 * The main search, phrased as the sentence a visitor would say. A plain GET
 * form, so it works before (or without) JavaScript and lands on /becas with
 * the same filters the directory reads from its URL.
 */
export async function SearchSentence({ submitLabel = "Buscar becas" }: { submitLabel?: string }) {
  const [countries, opportunities] = await Promise.all([getCountries(), getOpportunities()]);
  const withGrants = new Set(opportunities.filter((o) => o.category === "beca").map((o) => o.countrySlug));
  const destinations = countries.filter((c) => withGrants.has(c.slug));

  return (
    <form action="/becas" role="search" className="on-wine bg-wine text-paper">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <p className="font-display text-[1.75rem] leading-[1.75] sm:text-4xl sm:leading-[1.7]">
          Soy de{" "}
          <Blank name="nacionalidad" label="Tu nacionalidad">
            <option value="">cualquier país</option>
            {NATIONALITIES.map((n) => (
              <option key={n.code} value={n.code}>
                {n.name}
              </option>
            ))}
          </Blank>{" "}
          y quiero estudiar{" "}
          <Blank name="nivel" label="Nivel académico">
            <option value="">cualquier nivel</option>
            {Object.entries(LEVEL_IN_SENTENCE).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Blank>{" "}
          en{" "}
          <Blank name="pais" label="País de destino">
            <option value="">cualquier destino</option>
            {destinations.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </Blank>
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <label htmlFor="home-q" className="sr-only">
            Palabra clave
          </label>
          <input
            id="home-q"
            name="q"
            type="search"
            placeholder="Universidad, programa o palabra clave"
            className="w-full border border-paper/45 bg-transparent px-4 py-3.5 text-base text-paper placeholder:text-paper/75 sm:max-w-md"
          />
          <button
            type="submit"
            className="shrink-0 bg-paper px-8 py-3.5 text-base font-semibold text-wine transition-colors hover:bg-surface-2"
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
