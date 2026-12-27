"use client";

import Link from "next/link";
import { OpportunityRow } from "./opportunity-row";
import { sortByUrgency } from "@/lib/lifecycle";
import { useSaved } from "@/lib/saved";
import type { Country, Opportunity } from "@/lib/types";

export function SavedList({ opportunities, countries }: { opportunities: Opportunity[]; countries: Country[] }) {
  const saved = useSaved();
  const list = sortByUrgency(opportunities.filter((o) => saved.includes(o.slug)));

  if (list.length === 0) {
    return (
      <div className="border-t border-line py-12">
        <p className="font-display text-2xl">Todavía no has guardado ninguna beca.</p>
        <Link href="/becas" className="mt-6 inline-block bg-sun px-7 py-4 font-semibold text-navy-deep hover:bg-sun-deep">
          Buscar becas
        </Link>
      </div>
    );
  }
  return list.map((o) => (
    <OpportunityRow
      key={o.slug}
      opportunity={o}
      country={countries.find((c) => c.slug === o.countrySlug)}
      headingLevel="h2"
    />
  ));
}
