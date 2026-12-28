import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { toPlainText } from "@portabletext/react";
import { APPLY_LABEL, OpportunityRow, StatusLabel } from "@/components/opportunity-row";
import { BackToResults } from "@/components/back-to-results";
import { ListSection } from "@/components/list-section";
import { Newsletter } from "@/components/newsletter";
import { NextSteps } from "@/components/next-steps";
import { PageHeader } from "@/components/page-header";
import { PamNote } from "@/components/pam-note";
import { ReservedGrant } from "@/components/reserved-grant";
import { SaveButton } from "@/components/save-button";
import { ShareLink } from "@/components/share-link";
import { RichSummary } from "@/components/rich-summary";
import { Webinar } from "@/components/webinar";
import { getOpportunities, getOpportunity } from "@/lib/data/opportunities";
import { getCountries, getCountry } from "@/lib/data/countries";
import { announcesWebinar, getNextWebinar } from "@/lib/data/webinar";
import { findSimilarActive, isActiveOrClosing } from "@/lib/lifecycle";
import { formatClosingDate } from "@/lib/dates";
import { getAccessibleExternalLinkProps } from "@/lib/a11y";
import { nationalityName } from "@/lib/nationalities";
import {
  AREA_LABEL,
  CATEGORY_HUB_PATH,
  CATEGORY_LABEL,
  FUNDING_LABEL,
  LEVEL_LABEL,
  ROUTE_DESCRIPTION,
  ROUTE_LABEL,
  type Opportunity,
  type OpportunityCategory,
} from "@/lib/types";

export const revalidate = 3600;

const HUB_NAME: Record<OpportunityCategory, string> = { beca: "Todas las becas", trabajo: "Trabajo", migracion: "Migración" };

function whoCanApply(o: Opportunity): string | undefined {
  if (o.openToLatam) return "Toda Latinoamérica";
  return o.nationalities?.map(nationalityName).join(", ") || undefined;
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  if (!children) return null;
  return (
    <div className="border-t border-line py-3.5">
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}

export async function generateStaticParams() {
  const opportunities = await getOpportunities();
  return opportunities.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const opportunity = await getOpportunity(slug);
  if (!opportunity) return {};

  const country = await getCountry(opportunity.countrySlug);
  return {
    title: `${opportunity.title} — ${CATEGORY_LABEL[opportunity.category]} en ${country?.name ?? opportunity.countrySlug}`,
    description: toPlainText(opportunity.summary),
    alternates: { canonical: `/oportunidades/${opportunity.slug}` },
  };
}

export default async function OpportunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [o, opportunities, countries] = await Promise.all([getOpportunity(slug), getOpportunities(), getCountries()]);
  if (!o) notFound();

  const country = countries.find((c) => c.slug === o.countrySlug);
  const closed = !isActiveOrClosing(o);
  const similar = findSimilarActive(o, opportunities);
  const hubPath = CATEGORY_HUB_PATH[o.category];
  const webinar = announcesWebinar(o) ? getNextWebinar() : null;
  const applyUrl = o.applicationUrl ?? o.officialUrl;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: o.title,
            description: toPlainText(o.summary),
            articleSection: CATEGORY_LABEL[o.category],
          }).replace(/</g, "\\u003c"),
        }}
      />

      <PageHeader
        eyebrow={
          <>
            <BackToResults slug={o.slug} fallbackHref={hubPath} fallbackLabel={HUB_NAME[o.category]} />
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
              {country ? (
                <Link href={`/paises/${country.slug}`} className="inline-block underline-offset-4 first-letter:uppercase hover:underline">
                  {country.name}
                </Link>
              ) : null}
              <StatusLabel opportunity={o} />
            </div>
          </>
        }
        title={o.title}
      />

      <div className="mx-auto max-w-page px-6 pb-24">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <aside className="lg:sticky lg:top-24 lg:order-2 lg:self-start">
            <dl className="border-b border-line">
              <Fact label="Fecha límite">
                {o.closingDate ? <strong className="font-semibold">{formatClosingDate(o.closingDate)}</strong> : null}
                {o.deadlineNote ? <p className="text-sm text-ink-muted">{o.deadlineNote}</p> : null}
              </Fact>
              <Fact label="Apertura">{formatClosingDate(o.openingDate)}</Fact>
              <Fact label="Financiación">
                {[o.funding ? FUNDING_LABEL[o.funding] : null, o.fundingNote].filter(Boolean).join(". ")}
              </Fact>
              <Fact label="Nivel">{o.level ?? o.levels?.map((l) => LEVEL_LABEL[l]).join(", ")}</Fact>
              <Fact label="Área de estudio">{o.areas?.map((a) => AREA_LABEL[a]).join(", ")}</Fact>
              <Fact label="Nacionalidad">{whoCanApply(o)}</Fact>
              {o.route ? (
                <Fact label="Ruta migratoria">
                  {ROUTE_LABEL[o.route]}
                  <p className="text-sm text-ink-muted">{ROUTE_DESCRIPTION[o.route]}</p>
                </Fact>
              ) : null}
              <Fact label="Fuente">
                {o.officialUrl ? (
                  <a
                    href={o.officialUrl}
                    data-official={o.slug}
                    {...getAccessibleExternalLinkProps(`${o.sourceName}, fuente oficial (se abre en una pestaña nueva)`)}
                    className="text-navy-light underline underline-offset-4"
                  >
                    {o.sourceName}
                  </a>
                ) : (
                  o.sourceName
                )}
              </Fact>
              <Fact label="Última verificación">{formatClosingDate(o.lastVerified ?? o.lastReviewed)}</Fact>
            </dl>

            {o.reserved ? (
              <a
                href="#ventanilla"
                className="mt-6 flex items-center justify-center bg-sun px-6 py-4 font-semibold text-navy-deep transition-colors hover:bg-sun-deep"
              >
                Ver cómo solicitarla
              </a>
            ) : null}
            {!closed && applyUrl ? (
              <a
                href={applyUrl}
                data-official={o.slug}
                {...getAccessibleExternalLinkProps(`${APPLY_LABEL[o.category]} (se abre en una pestaña nueva)`)}
                className="mt-6 flex items-center justify-center bg-sun px-6 py-4 font-semibold text-navy-deep transition-colors hover:bg-sun-deep"
              >
                {APPLY_LABEL[o.category]}
              </a>
            ) : null}
            {o.category === "beca" ? (
              <div className="mt-2 flex flex-wrap gap-x-6">
                <SaveButton slug={o.slug} title={o.title} className="py-3" />
                <ShareLink slug={o.slug} title={o.title} className="py-3">
                  Compartir
                </ShareLink>
                {!closed && o.closingDate ? (
                  <a
                    href={`/oportunidades/${o.slug}/calendario`}
                    className="py-3 font-semibold text-navy-light underline-offset-4 hover:underline"
                  >
                    Añadir al calendario
                  </a>
                ) : null}
              </div>
            ) : null}
          </aside>

          <div className="max-w-2xl">
            {closed ? (
              <p className="mb-8 border-l-2 border-navy-light pl-5 text-lg">
                Esta convocatoria ya cerró. La mantengo como referencia para la próxima edición.
              </p>
            ) : null}
            <RichSummary value={o.summary} className="text-xl leading-relaxed" />
            {o.reserved ? <ReservedGrant slug={o.slug} /> : null}
            {webinar ? (
              <p className="mt-8 border-l-4 border-sun pl-5">
                El {webinar.day} de {webinar.month} te explico gratis cómo se pide una beca, junto a la Embajada de Ecuador en
                España.{" "}
                <a href="#webinar" className="font-semibold text-navy-light underline underline-offset-4">
                  Apúntate al webinar
                </a>
              </p>
            ) : null}
            <PamNote note={o.pamNote} />
            <ListSection title="Qué cubre" items={o.benefits} />
            <ListSection title="Requisitos" items={o.requirements} />
            <ListSection title="Documentos" items={o.documents} />
            {o.category === "beca" ? (
              <>
                {closed ? null : <NextSteps from={1} className="mt-14" />}
                <p className="mt-8 text-ink-muted">
                  ¿Primera vez que postulas? Tienes{" "}
                  <Link href="/recursos" className="text-navy-light underline underline-offset-4">
                    plantillas para copiar
                  </Link>
                  . Yo no gestiono esta beca. Las bases que publica la institución son las que valen: revísalas
                  antes de postular.
                </p>
              </>
            ) : null}
          </div>
        </div>

        {similar.length > 0 ? (
          <section className="mt-24">
            <h2 className="pb-6 text-3xl font-medium sm:text-4xl">
              {closed ? "Alternativas vigentes" : "Otras oportunidades"}
            </h2>
            {similar.map((s) => (
              <OpportunityRow
                key={s.slug}
                opportunity={s}
                country={countries.find((c) => c.slug === s.countrySlug)}
                showCategory
              />
            ))}
          </section>
        ) : null}
      </div>
      {webinar ? <Webinar /> : o.category === "beca" && !o.reserved ? <Newsletter compact /> : null}
    </main>
  );
}
