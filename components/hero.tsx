import Link from "next/link";
import { EditorialPhoto } from "./editorial-photo";
import { SearchSentence } from "./search-sentence";
import { getSiteSettings } from "@/lib/data/site-settings";

export async function Hero() {
  const settings = await getSiteSettings();

  return (
    <section>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-12 pt-12 sm:pt-20 lg:grid-cols-12 lg:items-end lg:pb-16">
        <div className={settings.heroImageUrl ? "lg:col-span-7" : "lg:col-span-10"}>
          {settings.heroEyebrow ? <p className="mb-5 text-ink-muted">{settings.heroEyebrow}</p> : null}
          <h1 className="text-[2.75rem] font-medium leading-[1.02] tracking-[-0.02em] text-wine sm:text-6xl lg:text-7xl">
            {settings.heroHeadline || "Las oportunidades existen. Te ayudamos a encontrarlas."}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            {settings.heroSubheadline ||
              "Becas internacionales para latinoamericanos, con requisitos claros, fechas límite y enlace a la fuente oficial."}
          </p>
          <p className="mt-5">
            Con{" "}
            <Link href="/sobre-pam" className="font-semibold text-wine underline underline-offset-4">
              Pam Guerrero
            </Link>
            , doctora en Turismo y ganadora de cinco becas.
          </p>
        </div>
        <div className="lg:col-span-5">
          <EditorialPhoto
            src={settings.heroImageUrl}
            alt={settings.heroImageAlt ?? "Foto principal"}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] lg:aspect-[4/5]"
            priority
          />
        </div>
      </div>
      <SearchSentence submitLabel={settings.heroCtaLabel || "Buscar becas"} />
    </section>
  );
}
