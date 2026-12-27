import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { OpportunitiesExplorer } from "@/components/opportunities-explorer";
import { getOpportunities } from "@/lib/data/opportunities";
import { getCountries } from "@/lib/data/countries";
import { getSiteSettings } from "@/lib/data/site-settings";
import { filtersToQuery, parseFilters, type RawSearchParams } from "@/lib/search";

export const metadata: Metadata = {
  title: "Becas para estudiar en el extranjero",
  description: "Becas de pregrado, maestría y doctorado para latinoamericanos, con cobertura y requisitos claros.",
  alternates: { canonical: "/becas" },
};

const STEPS = [
  {
    title: "Revisa qué cubre de verdad",
    body: "Matrícula, manutención y seguro médico no siempre van juntos — lee el detalle antes de ilusionarte con el titular.",
  },
  {
    title: "Prepara documentos con meses de anticipación",
    body: "Cartas de recomendación, certificados apostillados y pruebas de idioma toman más tiempo del que parece.",
  },
  {
    title: "Postula a más de una",
    body: "Las becas más competitivas reciben miles de postulaciones. Diversificar sube tus probabilidades reales.",
  },
];

type SearchParams = Promise<RawSearchParams>;

export default async function BecasPage({ searchParams }: { searchParams: SearchParams }) {
  const [params, opportunities, countries, settings] = await Promise.all([
    searchParams,
    getOpportunities(),
    getCountries(),
    getSiteSettings(),
  ]);
  const header = settings.becasHeader;

  return (
    <main>
      <PageHeader
        eyebrow={header?.eyebrow || "Directorio"}
        title={header?.title || "Becas para latinoamericanos"}
        dek={header?.dek || "Filtra por tu nacionalidad, destino, nivel, área y financiación. Cada ficha enlaza a la fuente oficial."}
      />

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-4">
          <OpportunitiesExplorer
            key={filtersToQuery(parseFilters(params))}
            opportunities={opportunities}
            countries={countries}
            lockedCategory="beca"
          />

        <section className="mt-24 border-t border-line pt-14">
          <h2 className="text-3xl font-medium sm:text-4xl">Antes de postular</h2>
          <dl className="mt-8 grid gap-10 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.title}>
                <dt className="font-display text-xl font-medium">{s.title}</dt>
                <dd className="mt-2 text-ink-muted">{s.body}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
