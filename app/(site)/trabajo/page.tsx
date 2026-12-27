import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { OpportunitiesExplorer } from "@/components/opportunities-explorer";
import { getOpportunities } from "@/lib/data/opportunities";
import { getCountries } from "@/lib/data/countries";
import { getSiteSettings } from "@/lib/data/site-settings";
import { filtersToQuery, parseFilters, type RawSearchParams } from "@/lib/search";

export const metadata: Metadata = {
  title: "Trabajo en el extranjero para latinoamericanos",
  description: "Empleos que patrocinan visa de trabajo o aceptan candidatos remotos desde cualquier país de Latinoamérica.",
  alternates: { canonical: "/trabajo" },
};

type SearchParams = Promise<RawSearchParams>;

export default async function TrabajoPage({ searchParams }: { searchParams: SearchParams }) {
  const [params, opportunities, countries, settings] = await Promise.all([
    searchParams,
    getOpportunities(),
    getCountries(),
    getSiteSettings(),
  ]);
  const header = settings.trabajoHeader;

  return (
    <main>
      <PageHeader
        eyebrow={header?.eyebrow || "Oportunidades · Trabajo"}
        title={header?.title || "Trabajo para latinoamericanos"}
        dek={
          header?.dek ||
          "Dos caminos reales: un empleador que patrocina tu visa, o un puesto remoto que no te pide reubicarte. Filtra por el que te sirve."
        }
      />

      <div className="mx-auto max-w-page px-6 pb-24 pt-4">
        <OpportunitiesExplorer
          key={filtersToQuery(parseFilters(params))}
          opportunities={opportunities}
          countries={countries}
          lockedCategory="trabajo"
        />
      </div>
    </main>
  );
}
