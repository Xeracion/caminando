import Link from "next/link";
import { StoryCard } from "./story-card";
import { getStories } from "@/lib/data/stories";

export async function StoriesSection() {
  const stories = await getStories();
  const [first, ...rest] = stories;

  if (!first) return null;

  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-page px-6 py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-10">
          <h2 className="text-4xl font-medium tracking-[-0.01em] sm:text-5xl">Historias de quienes ya se fueron</h2>
          <Link href="/historias" className="font-semibold text-navy-light underline underline-offset-4">
            Ver todas
          </Link>
        </div>

        <div className={rest.length > 0 ? "grid gap-12 lg:grid-cols-[1.6fr_1fr]" : ""}>
          <StoryCard story={first} large />
          {rest.length > 0 ? (
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
              {rest.slice(0, 2).map((s) => (
                <StoryCard key={s.slug} story={s} />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
