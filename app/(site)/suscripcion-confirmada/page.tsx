import type { Metadata } from "next";
import Link from "next/link";
import { MyGrantsLink } from "@/components/my-grants-link";
import { PageHeader } from "@/components/page-header";
import { RememberSubscription } from "@/components/remember-subscription";
import { OpportunityRow } from "@/components/opportunity-row";
import { getCountries } from "@/lib/data/countries";
import { getOpportunities } from "@/lib/data/opportunities";
import { getAccessibleExternalLinkProps } from "@/lib/a11y";
import { getNextWebinar } from "@/lib/data/webinar";
import { sortByUrgency } from "@/lib/lifecycle";

export const metadata: Metadata = {
  title: "Suscripción confirmada",
  robots: { index: false },
};

export const revalidate = 3600;

/** Where Kit sends people after they click the link in the confirmation email. */
export default async function SuscripcionConfirmadaPage() {
  const webinar = getNextWebinar();
  const [opportunities, countries] = await Promise.all([getOpportunities(), getCountries()]);
  const reserved = sortByUrgency(opportunities.filter((o) => o.reserved));
  return (
    <main>
      <RememberSubscription />
      <PageHeader title="Ya eres caminante" dek="Tu suscripción está confirmada. Te escribiré con becas y consejos para que no te pierdas ninguna." />
      <div className="mx-auto max-w-page px-6 pb-24">
        <MyGrantsLink />
        {reserved.length > 0 ? (
          <section>
            <h2 className="text-3xl font-medium">Tus becas de ventanilla</h2>
            <p className="mb-6 mt-3 max-w-xl text-lg text-ink-muted">
              Completas y con tiempo para prepararlas.
            </p>
            {reserved.map((o) => (
              <OpportunityRow key={o.slug} opportunity={o} country={countries.find((c) => c.slug === o.countrySlug)} />
            ))}
          </section>
        ) : null}
        {webinar ? (
          <p className="mt-12 max-w-xl border-t border-line pt-8 text-lg">
            El domingo {webinar.day} de {webinar.month}, a las {webinar.time} de España, la Embajada de Ecuador en España y yo
            hacemos un webinar gratis sobre becas. La inscripción va aparte:{" "}
            <a
              href={webinar.signUpUrl}
              {...getAccessibleExternalLinkProps("Inscríbete aquí en el webinar (se abre en una pestaña nueva)")}
              className="font-semibold text-navy-light underline underline-offset-4"
            >
              inscríbete aquí
            </a>
            .
          </p>
        ) : null}
        <p className={webinar ? "mt-6" : "mt-12"}>
          <Link href="/becas" className="font-semibold text-navy-light underline underline-offset-4">
            Buscar becas para tu país y tu nivel
          </Link>
        </p>
        <p className="mt-10 font-display text-2xl">Seguimos caminando. Pam</p>
      </div>
    </main>
  );
}
