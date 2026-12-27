import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { GuideList } from "@/components/guides-section";
import { getGuide, getGuides } from "@/lib/data/guides";
import { formatClosingDate } from "@/lib/dates";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getGuides()).map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const guide = await getGuide((await params).slug);
  if (!guide) return {};
  return { title: guide.title, description: guide.dek, alternates: { canonical: `/guias/${guide.slug}` } };
}

export default async function GuidePage({ params }: Params) {
  const { slug } = await params;
  const guides = await getGuides();
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.dek,
            dateModified: guide.updated,
            author: { "@type": "Organization", name: "Caminando.lat" },
            ...(guide.reviewedByPam
              ? { editor: { "@type": "Person", name: "Pam Guerrero", url: "https://caminando.lat/sobre-pam" } }
              : {}),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <article className="mx-auto max-w-3xl px-6 pb-20 pt-10 sm:pt-14">
        <Link href="/guias" className="font-semibold text-navy-light underline-offset-4 hover:underline">
          <span aria-hidden="true">← </span>Todas las guías
        </Link>
        <h1 className="mt-8 text-[2.4rem] font-medium leading-[1.06] tracking-[-0.015em] sm:text-6xl">
          {guide.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-ink-muted">{guide.dek}</p>
        <p className="mt-6 text-sm text-ink-muted">
          {guide.reviewedByPam ? (
            <>
              Revisada por{" "}
              <Link href="/sobre-pam" className="text-navy-light underline underline-offset-4">
                Pam Guerrero
              </Link>
              .{" "}
            </>
          ) : null}
          {guide.updated ? `Actualizada el ${formatClosingDate(guide.updated)}.` : null}
        </p>
        <div className="prose-story guide-body mt-10 border-t border-line pt-10 text-lg">
          <PortableText value={guide.body} />
        </div>
        <p className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link href="/becas" className="bg-sun px-7 py-4 text-center font-semibold text-navy-deep hover:bg-sun-deep">
            Buscar becas
          </Link>
          <Link href="/recursos" className="border border-navy-light px-7 py-4 text-center font-semibold text-navy-light">
            Ver plantillas
          </Link>
        </p>
      </article>
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="pb-6 text-3xl font-medium sm:text-4xl">Sigue leyendo</h2>
        <GuideList guides={guides.filter((g) => g.slug !== slug).slice(0, 3)} />
      </section>
    </main>
  );
}
