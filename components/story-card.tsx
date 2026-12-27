import Link from "next/link";
import { EditorialPhoto } from "./editorial-photo";
import { getCountry } from "@/lib/data/countries";
import type { Story } from "@/lib/types";

export async function StoryCard({ story, large = false, sideBySide = false }: { story: Story; large?: boolean; sideBySide?: boolean }) {
  const country = await getCountry(story.countrySlug);
  const destination = `${story.originCountry} → ${country?.name ?? story.countrySlug}`;

  return (
    <Link
      href={`/historias/${story.slug}`}
      className={`group block ${sideBySide && story.imageUrl ? "lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-10" : ""}`}
    >
      <EditorialPhoto
        src={story.imageUrl}
        alt={story.imageAlt ?? destination}
        dataAttribute={story.imageDataAttribute}
        tone="warm"
        sizes={large ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
        className={`mb-5 aspect-[4/3] ${sideBySide ? "lg:mb-0" : ""}`}
      />
      <div>
        <p className="text-sm text-ink-muted">
          {story.originCountry} a {country?.name ?? story.countrySlug}, {story.readingMinutes} min de lectura
        </p>
        <h3
          className={`mt-2 font-medium leading-tight decoration-1 underline-offset-4 group-hover:text-wine group-hover:underline ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}
        >
          {story.headline}
        </h3>
        <p className={`mt-3 text-ink-muted ${large ? "max-w-2xl text-lg" : ""}`}>{story.dek}</p>
      </div>
    </Link>
  );
}
