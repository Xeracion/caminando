import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SavedList } from "@/components/saved-list";
import { getCountries } from "@/lib/data/countries";
import { getOpportunities } from "@/lib/data/opportunities";

export const revalidate = 3600;

export const metadata: Metadata = { title: "Tus becas guardadas", robots: { index: false } };

export default async function GuardadasPage() {
  const [opportunities, countries] = await Promise.all([getOpportunities(), getCountries()]);
  return (
    <main>
      <PageHeader
        eyebrow="Guardadas"
        title="Tus becas"
        dek="Ordenadas por fecha límite. Se guardan solo en este dispositivo, sin crear una cuenta."
      />
      <div className="mx-auto max-w-page px-6 pb-24">
        <SavedList opportunities={opportunities} countries={countries} />
      </div>
    </main>
  );
}
