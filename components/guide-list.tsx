import Link from "next/link";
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
