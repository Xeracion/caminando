import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { EditorialPhoto } from "@/components/editorial-photo";
import { PageHeader } from "@/components/page-header";
import { getStories, getStory } from "@/lib/data/stories";
import { getCountry } from "@/lib/data/countries";

export async function generateStaticParams() {
  const stories = await getStories();
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) return {};
  return {
    title: story.headline,
    description: story.dek,
    alternates: { canonical: `/historias/${story.slug}` },
    openGraph: story.imageUrl ? { images: [{ url: story.imageUrl }] } : undefined,
  };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) notFound();

  const country = await getCountry(story.countrySlug);
  const destination = `${story.originCountry} → ${country?.name ?? story.countrySlug}`;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: story.headline,
            description: story.dek,
            image: story.imageUrl,
            author: { "@type": "Organization", name: "Caminando.lat" },
          }),
        }}
      />

      <PageHeader
        eyebrow={
          <>
            <Link href="/historias" className="font-semibold text-paper underline-offset-4 hover:underline">
              <span aria-hidden="true">← </span>Todas las historias
            </Link>
            <p className="mt-6">
              {story.theme} · {destination} · {story.readingMinutes} min de lectura
            </p>
          </>
        }
        title={story.headline}
        dek={story.dek}
      />

      <div data-reveal className="mx-auto max-w-5xl px-6">
        <EditorialPhoto
          src={story.imageUrl}
          alt={story.imageAlt ?? destination}
          className="aspect-[16/9]"
        />
      </div>

      <div data-reveal className="mx-auto max-w-3xl px-6 py-14">
        {story.body && story.body.length > 0 ? (
          <div className="prose-story">
            <PortableText value={story.body} />
          </div>
        ) : (
          <p className="rounded-sm border border-dashed border-line-strong p-8 text-center text-sm text-ink-muted">
            El reportaje completo está en preparación — por ahora, el resumen de arriba es todo lo que tenemos
            publicado de esta historia.
          </p>
        )}
      </div>
    </main>
  );
}
