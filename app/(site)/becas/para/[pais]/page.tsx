import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OpportunityRow } from "@/components/opportunity-row";
import { PageHeader } from "@/components/page-header";
import { getCountries } from "@/lib/data/countries";
import { getOpportunities } from "@/lib/data/opportunities";
import { sortByUrgency } from "@/lib/lifecycle";
import { NATIONALITIES, nationalityPath, nationalitySlug } from "@/lib/nationalities";
import { searchOpportunities } from "@/lib/search";
import type { Opportunity } from "@/lib/types";

export const revalidate = 3600;
export const dynamicParams = false;

type Params = { params: Promise<{ pais: string }> };

const findNationality = (slug: string) => NATIONALITIES.find((n) => nationalitySlug(n.name) === slug);

export function generateStaticParams() {
  return NATIONALITIES.map((n) => ({ pais: nationalitySlug(n.name) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const n = findNationality((await params).pais);
  if (!n) return {};
  return {
    title: `Becas para ${n.plural}`,
    description: `Becas internacionales a las que pueden postular personas de ${n.name}, con requisitos, fechas límite y fuente oficial.`,
    alternates: { canonical: nationalityPath(n.name) },
  };
}

export default async function NationalityPage({ params }: Params) {
  const n = findNationality((await params).pais);
  if (!n) notFound();

  const [opportunities, countries] = await Promise.all([getOpportunities(), getCountries()]);
  const countryBySlug = new Map(countries.map((c) => [c.slug, c]));
  const { matches } = searchOpportunities(opportunities, countries, { categoria: "beca", nacionalidad: n.code });
  const onlyThem = (o: Opportunity) => !o.openToLatam && o.nationalities?.length === 1;
  const groups = [
    { title: `Solo para ${n.plural}`, list: sortByUrgency(matches.filter(onlyThem)) },
    { title: "Abiertas también a otros países", list: sortByUrgency(matches.filter((o) => !onlyThem(o))) },
  ].filter((g) => g.list.length > 0);

  return (
    <main>
      <PageHeader
        eyebrow="Becas por nacionalidad"
        title={`Becas para ${n.plural}`}
        dek={`${matches.length} ${matches.length === 1 ? "convocatoria vigente admite" : "convocatorias vigentes admiten"} a personas de ${n.name}, según su fuente.`}
      />
      <div className="mx-auto max-w-page px-6 pb-24">
        {groups.map((g) => (
          <section key={g.title} className="mb-16">
            <h2 className="pb-6 text-3xl font-medium">{g.title}</h2>
            {g.list.map((o) => (
              <OpportunityRow key={o.slug} opportunity={o} country={countryBySlug.get(o.countrySlug)} />
            ))}
          </section>
        ))}
        <Link
          href={`/becas?nacionalidad=${n.code}`}
          className="inline-block bg-sun px-7 py-4 font-semibold text-navy-deep transition-colors hover:bg-sun-deep"
        >
          Filtrar por nivel, área y destino
        </Link>
      </div>
    </main>
  );
}
