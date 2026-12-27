import Link from "next/link";
import { OpportunityRow } from "./opportunity-row";
import { getOpportunities } from "@/lib/data/opportunities";
import { getCountries } from "@/lib/data/countries";
import { isActiveOrClosing, sortByUrgency } from "@/lib/lifecycle";

export async function FeaturedOpportunities() {
  const [opportunities, countries] = await Promise.all([getOpportunities(), getCountries()]);
  const current = sortByUrgency(opportunities.filter((o) => o.category === "beca" && isActiveOrClosing(o)));
  if (current.length === 0) return null;
  const countryBySlug = new Map(countries.map((c) => [c.slug, c]));

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
        <h2 className="text-4xl font-medium tracking-[-0.01em] sm:text-5xl">Becas vigentes</h2>
        <Link href="/becas" className="font-semibold text-navy-light underline underline-offset-4">
          {current.length === 1 ? "Ver el directorio" : `Ver las ${current.length} becas`}
        </Link>
      </div>
      {current.slice(0, 5).map((o) => (
        <OpportunityRow key={o.slug} opportunity={o} country={countryBySlug.get(o.countrySlug)} />
      ))}
    </section>
  );
}
