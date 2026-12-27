import Link from "next/link";
import { getGuides } from "@/lib/data/guides";
import type { Guide } from "@/lib/types";

export function GuideList({ guides, headingLevel: Heading = "h3" }: { guides: Guide[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul>
      {guides.map((g) => (
        <li key={g.slug} className="border-t border-line">
          <Link
            href={`/guias/${g.slug}`}
            className="group grid gap-x-12 gap-y-2 py-7 md:grid-cols-[1fr_1fr] md:items-baseline"
          >
            <Heading className="text-2xl font-medium leading-snug underline-offset-4 group-hover:text-navy-light group-hover:underline sm:text-3xl">
              {g.title}
            </Heading>
            <p className="text-ink-muted">{g.dek}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export async function GuidesSection() {
  const guides = await getGuides();
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-page px-6 py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
          <h2 className="text-4xl font-medium tracking-[-0.01em] sm:text-5xl">Aprende a conseguirla</h2>
          <Link href="/recursos" className="font-semibold text-navy-light underline underline-offset-4">
            Plantillas para copiar
          </Link>
        </div>
        <GuideList guides={guides.slice(0, 4)} />
      </div>
    </section>
  );
}
