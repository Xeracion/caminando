import Link from "next/link";
import { EditorialPhoto } from "./editorial-photo";
import { getOpportunities } from "@/lib/data/opportunities";
import { getStories } from "@/lib/data/stories";
import { getSiteSettings } from "@/lib/data/site-settings";
import { isActiveOrClosing } from "@/lib/lifecycle";
import type { Opportunity, SiteSettings } from "@/lib/types";

const ITEMS = [
  {
    href: "/becas",
    title: "Estudiar",
    copy: "Becas de pregrado, maestría y doctorado en universidades de todo el mundo.",
    category: "beca" as const,
    imageKey: "quickAccessEstudiar" as const,
  },
  {
    href: "/trabajo",
    title: "Trabajar",
    copy: "Empleos que patrocinan visa o aceptan candidatos remotos desde Latinoamérica.",
    category: "trabajo" as const,
    imageKey: "quickAccessTrabajar" as const,
  },
  {
    href: "/migracion",
    title: "Migrar",
    copy: "Rutas para pasar de los estudios o el trabajo a la residencia.",
    category: "migracion" as const,
    imageKey: "quickAccessMigrar" as const,
  },
  {
    href: "/historias",
    title: "Historias",
    copy: "Reportajes reales de personas que ya hicieron el camino, con lo bueno y lo difícil.",
    category: null,
    imageKey: "quickAccessHistorias" as const,
  },
];

function cardImage(settings: SiteSettings, item: (typeof ITEMS)[number]) {
  const key = item.imageKey;
  return {
    src: settings[`${key}ImageUrl`],
    alt: settings[`${key}ImageAlt`] ?? item.title,
  };
}

function countLabel(opportunities: Opportunity[], category: (typeof ITEMS)[number]["category"], storyCount: number) {
  if (!category) return storyCount === 0 ? "Muy pronto, las primeras" : `${storyCount} publicada${storyCount === 1 ? "" : "s"}`;
  const count = opportunities.filter((o) => o.category === category && isActiveOrClosing(o)).length;
  if (count === 0) return "Muy pronto, las primeras";
  return `${count} vigente${count === 1 ? "" : "s"}`;
}

export async function QuickAccess() {
  const [opportunities, settings, stories] = await Promise.all([getOpportunities(), getSiteSettings(), getStories()]);

  // Work and migration join once they have something to show. Until then the
  // grants and stories have their own sections on this page.
  const items = ITEMS.filter((item) => !item.category || opportunities.some((o) => o.category === item.category && isActiveOrClosing(o)));
  if (!items.some((item) => item.category && item.category !== "beca")) return null;

  return (
    <section className="border-t border-line">
      <div className="mx-auto grid max-w-page gap-x-8 px-6 py-16 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
        {items.map((item) => {
          const image = cardImage(settings, item);
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group flex gap-5 border-b border-line py-6 last:border-b-0 sm:block sm:border-b-0 sm:py-0"
            >
              <EditorialPhoto
                src={image.src}
                alt={image.alt}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 7rem"
                className="aspect-[4/5] w-28 shrink-0 self-start sm:mb-5 sm:w-auto"
              />
              <div>
              <h3 className="text-3xl font-medium underline-offset-4 group-hover:underline">{item.title}</h3>
              <p className="mt-2 text-ink-muted">{item.copy}</p>
              <p className="mt-3 font-data text-sm font-semibold">{countLabel(opportunities, item.category, stories.length)}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
