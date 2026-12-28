import Link from "next/link";
import { EditorialPhoto } from "./editorial-photo";
import { getCountries } from "@/lib/data/countries";
import { getOpportunities } from "@/lib/data/opportunities";
import { getSiteSettings } from "@/lib/data/site-settings";
import { formatShortDate } from "@/lib/dates";
import { getLifecycle, isActiveOrClosing, isSingleNationality, sortByUrgency } from "@/lib/lifecycle";

/** Right under the route: who guides you, and the nearest deadlines for those who only want to look. */
export async function ClosingSoon() {
  const [settings, opportunities, countries] = await Promise.all([getSiteSettings(), getOpportunities(), getCountries()]);
  const current = sortByUrgency(opportunities.filter((o) => o.category === "beca" && isActiveOrClosing(o)));
  const dated = current.filter((o) => getLifecycle(o).daysLeft !== undefined && !isSingleNationality(o)).slice(0, 4);
  const countryName = new Map(countries.map((c) => [c.slug, c.name]));

  return (
    <section className="mx-auto grid max-w-page gap-x-16 gap-y-10 px-6 py-10 lg:grid-cols-[20.5rem_1fr]">
      <div className="flex items-center gap-4 self-start">
        <EditorialPhoto
          src={settings.founderImageUrl}
          alt={settings.founderImageAlt ?? "Pam Guerrero"}
          sizes="13rem"
          className="h-28 w-23 shrink-0 [&_img]:origin-[52%_38%] [&_img]:scale-[1.75]"
        />
        <p className="leading-snug">
          Soy{" "}
          <Link href="/sobre-pam" className="font-semibold text-navy-light underline underline-offset-4">
            Pam Guerrero
          </Link>
          , doctora en Turismo. Gané cinco becas y aquí te guío para buscar la tuya.
        </p>
      </div>

      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pb-3">
          <h2 className="text-3xl font-medium">{dated.length > 0 ? "Cierran pronto" : "Becas vigentes"}</h2>
          <Link href="/becas" className="font-semibold text-navy-light underline underline-offset-4">
            {current.length > 1 ? `Ver las ${current.length} becas vigentes` : "Ver el directorio"}
          </Link>
        </div>
        <ul>
          {dated.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/oportunidades/${o.slug}`}
                className="group grid grid-cols-[4.5rem_1fr] items-baseline gap-x-4 border-t border-line py-3 sm:grid-cols-[6rem_1fr_auto]"
              >
                <span className="font-data font-semibold">{formatShortDate(o.closingDate!)}</span>
                <span className="font-display text-xl leading-snug underline-offset-4 group-hover:underline">{o.title}</span>
                <span className="col-start-2 text-ink-muted first-letter:uppercase sm:col-start-3">{countryName.get(o.countrySlug)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
