import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProfileForm } from "@/components/profile-form";
import { RecommendedGrant } from "@/components/recommended-grant";
import { RememberResults } from "@/components/remember-results";
import { getCountries } from "@/lib/data/countries";
import { getOpportunities } from "@/lib/data/opportunities";
import { isNewsletterEnabled } from "@/lib/newsletter";
import { describeProfile, parseProfile, profileQuery, recommend } from "@/lib/recommend";
import type { RawSearchParams } from "@/lib/search";

export const metadata: Metadata = {
  title: "Tus becas",
  description: "Entre 3 y 5 becas elegidas para tu país, tu nivel de estudios y tu área.",
  robots: { index: false },
};

/** The answer to the home page: a few grants, why each one, and the offer to send them by email. */
export default async function MisBecasPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const profile = parseProfile(await searchParams);
  if (!profile) redirect("/");

  const [opportunities, countries] = await Promise.all([getOpportunities(), getCountries()]);
  const recommendations = recommend(opportunities, profile);
  const countryBySlug = new Map(countries.map((c) => [c.slug, c]));
  const query = profileQuery(profile);
  const total = recommendations.length;
  const canSend = isNewsletterEnabled && total > 0;

  return (
    <main>
      <RememberResults address={`/mis-becas?${query}`} />
      <header className="on-navy bg-navy text-paper">
        <div className="mx-auto max-w-page px-6 pb-8 pt-7 sm:pb-12 sm:pt-12">
          <h1 className="max-w-4xl text-[2.6rem] font-medium leading-[1.02] tracking-[-0.02em] sm:text-7xl">
            {total === 0 ? "Hoy no tengo una beca para ti" : total === 1 ? "Esta beca puede ser para ti" : `Estas ${total} becas pueden ser para ti`}
          </h1>
          <details className="group mt-4 text-lg">
            <summary className="cursor-pointer list-none text-paper/85 [&::-webkit-details-marker]:hidden">
              Me contaste: {describeProfile(profile)}{" "}
              <span className="ml-1 inline-block py-1 font-semibold text-sun underline underline-offset-4">Cambiar</span>
            </summary>
            <div className="mt-4">
              <ProfileForm key={query} profile={profile} />
            </div>
          </details>
          {canSend ? (
            <a href="#enviar" className="mt-5 block bg-sun px-7 py-3.5 text-center font-semibold text-navy-deep hover:bg-sun-deep lg:hidden">
              Recibirlas en mi correo
            </a>
          ) : null}
        </div>
      </header>

      <div className="mx-auto grid max-w-page gap-x-20 gap-y-4 px-6 pb-20 pt-9 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_25rem]">
        <div>
          <ol>
            {recommendations.map((r) => (
              <RecommendedGrant key={r.opportunity.slug} recommendation={r} country={countryBySlug.get(r.opportunity.countrySlug)} />
            ))}
          </ol>
          <p className="border-t border-line pt-6 text-ink-muted">
            Las elijo según lo que publica cada institución. Quien decide la beca es ella: revisa siempre sus bases.{" "}
            <Link href={`/becas?${query}`} className="font-semibold text-navy-light underline underline-offset-4">
              Ver todas las de tu perfil
            </Link>
          </p>
        </div>
        {canSend ? (
          <aside id="enviar" className="scroll-mt-20 -mx-6 bg-surface-2 p-6 sm:mx-0 sm:p-8 lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-3xl font-medium leading-tight">Te las envío y sigo buscando por ti</h2>
            <p className="mt-2 text-lg">Dime cómo te llamas y dónde escribirte. Cuando analice otras becas que te puedan servir, te las mando.</p>
            <NewsletterForm className="mt-5" profile={profile} />
          </aside>
        ) : null}
      </div>
    </main>
  );
}
