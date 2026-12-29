import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProfileForm } from "@/components/profile-form";
import { MoreGrants, RecommendedGrant } from "@/components/recommended-grant";
import { RememberResults } from "@/components/remember-results";
import { getCountries } from "@/lib/data/countries";
import { getOpportunities } from "@/lib/data/opportunities";
import { isNewsletterEnabled } from "@/lib/newsletter";
import { describeProfile, openToAll, parseProfile, profileQuery, recommend } from "@/lib/recommend";
import type { RawSearchParams } from "@/lib/search";
import { canSeeAllGrants, hasAccess, profilePass } from "@/lib/subscriber-access";
import { SUBSCRIBER_COOKIE } from "@/lib/subscriber-cookie";

export const metadata: Metadata = {
  title: "Tus becas",
  description: "Entre 3 y 5 becas elegidas para tu país, tu nivel de estudios y tu área.",
  robots: { index: false },
};

/** The answer to the home page: two grants to read whole, and all of them as soon as the reader leaves an email. */
export default async function MisBecasPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const params = await searchParams;
  const profile = parseProfile(params);
  if (!profile) redirect("/");

  const [opportunities, countries] = await Promise.all([getOpportunities(), getCountries()]);
  const recommendations = recommend(opportunities, profile);
  const countryBySlug = new Map(countries.map((c) => [c.slug, c]));
  const query = profileQuery(profile);
  const total = recommendations.length;
  const jar = await cookies();
  // Without a newsletter nobody could leave an email, so nothing is held back.
  const seesAll = !isNewsletterEnabled || canSeeAllGrants(jar, query, params.pase);
  const open = seesAll ? recommendations : openToAll(recommendations);
  const rest = recommendations.filter((r) => !open.includes(r));
  const confirmed = hasAccess(jar.get(SUBSCRIBER_COOKIE)?.value);
  const canSend = isNewsletterEnabled && total > 0 && !confirmed;
  const address = `/mis-becas?${query}${params.pase === profilePass(query) ? `&pase=${params.pase}` : ""}`;

  return (
    <main>
      <RememberResults address={address} />
      <header className="on-navy bg-navy text-paper">
        <div className="mx-auto max-w-page px-6 pb-8 pt-7 sm:pb-12 sm:pt-12">
          {confirmed && params.bienvenida ? (
            <p role="status" className="mb-5 text-xl font-semibold text-sun">
              ¡Ya eres caminante! Tu correo está confirmado.
            </p>
          ) : null}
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
          {rest.length > 0 ? (
            <a href="#enviar" className="mt-5 block rounded-xl bg-sun px-7 py-3.5 text-center font-semibold text-navy-deep hover:bg-sun-deep lg:hidden">
              {`Ver las ${total}`}
            </a>
          ) : null}
        </div>
      </header>

      <div className="mx-auto grid max-w-page gap-x-20 gap-y-4 px-6 pb-20 pt-9 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_25rem]">
        <div>
          <ol id="tus-becas" className="scroll-mt-24">
            {open.map((r) => (
              <RecommendedGrant key={r.opportunity.slug} confirmed={confirmed} recommendation={r} country={countryBySlug.get(r.opportunity.countrySlug)} />
            ))}
          </ol>
          {rest.length > 0 ? <MoreGrants countries={rest.map((r) => countryBySlug.get(r.opportunity.countrySlug)?.name ?? "")} /> : null}
        </div>
        {canSend ? (
          <aside
            id="enviar"
            className="-mx-6 scroll-mt-20 bg-surface-2 p-6 sm:mx-0 sm:rounded-2xl sm:p-8 lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:self-start"
          >
            {rest.length > 0 ? (
              <div className="mb-5">
                <h2 className="text-3xl font-medium leading-tight">¿Te las enseño?</h2>
                <p className="mt-2 text-lg">
                  Déjame tu correo y busco las que son exactamente para ti. Te las envío y también las ves aquí, ahora mismo.
                </p>
              </div>
            ) : null}
            <NewsletterForm key="correo" className="" profile={profile} sent={seesAll} />
          </aside>
        ) : null}
        <p className="border-t border-line pt-6 text-ink-muted lg:col-start-1">
          Las elijo según lo que publica cada institución. Quien decide la beca es ella: revisa siempre sus bases.{" "}
          {rest.length === 0 ? (
            <Link href={`/becas?${query}`} className="font-semibold text-navy-light underline underline-offset-4">
              Ver todas las de tu perfil
            </Link>
          ) : null}
        </p>
      </div>
    </main>
  );
}
