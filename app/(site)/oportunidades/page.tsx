import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { OpportunitiesExplorer } from "@/components/opportunities-explorer";
import { getOpportunities } from "@/lib/data/opportunities";
import { getCountries } from "@/lib/data/countries";
import { getSiteSettings } from "@/lib/data/site-settings";
import { filtersToQuery, parseFilters, type RawSearchParams } from "@/lib/search";

export const metadata: Metadata = {
  title: "Oportunidades para latinoamericanos",
  description: "Explora becas, empleos con visa y rutas de migración activas ahora mismo, por país o categoría.",
  alternates: { canonical: "/oportunidades" },
};

type SearchParams = Promise<RawSearchParams>;

export default async function OportunidadesPage({ searchParams }: { searchParams: SearchParams }) {
  const [params, opportunities, countries, settings] = await Promise.all([
    searchParams,
    getOpportunities(),
    getCountries(),
    getSiteSettings(),
  ]);
  const header = settings.oportunidadesHeader;

  return (
    <main>
      <PageHeader
        eyebrow={header?.eyebrow || "Oportunidades"}
        title={header?.title || "El directorio maestro"}
        dek={header?.dek || "Becas, trabajo y migración en un solo lugar. Filtra por lo que buscas — el catálogo crece cada semana."}
      />
      <div className="mx-auto max-w-page px-6 pb-24 pt-4">
        <OpportunitiesExplorer
          key={filtersToQuery(parseFilters(params))}
          opportunities={opportunities}
          countries={countries}
        />
      </div>
    </main>
  );
}
