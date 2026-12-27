import { Suspense } from "react";
import Image from "next/image";
import { RouteFinder, RouteSteps, type LevelCounts } from "./route-finder";
import { getCountries } from "@/lib/data/countries";
import { getOpportunities } from "@/lib/data/opportunities";
import { getSiteSettings } from "@/lib/data/site-settings";
import { NATIONALITIES } from "@/lib/nationalities";
import { searchOpportunities } from "@/lib/search";
import { LEVEL_LABEL, type StudyLevel } from "@/lib/types";

/** The home page opens on the route itself: four stops, the first one ready to answer. */
export async function Hero() {
  const [settings, opportunities, countries] = await Promise.all([getSiteSettings(), getOpportunities(), getCountries()]);
  const levels = Object.keys(LEVEL_LABEL) as StudyLevel[];
  const counts: LevelCounts = Object.fromEntries(
    NATIONALITIES.map((n) => [
      n.code,
      Object.fromEntries(
        levels.map((nivel) => [
          nivel,
          searchOpportunities(opportunities, countries, { categoria: "beca", nacionalidad: n.code, nivel }).matches.length,
        ]),
      ),
    ]),
  );

  return (
    <section id="ruta" className="on-navy overflow-hidden bg-navy text-paper">
      <div className="relative mx-auto max-w-page px-6 pb-10 pt-6 lg:pb-12 lg:pt-14">
        <h1 className="max-w-[43rem] text-[2.7rem] font-medium leading-none tracking-[-0.025em] sm:text-7xl lg:max-w-[48rem] lg:text-wrap lg:text-[5.75rem] lg:leading-[0.98]">
          {settings.heroHeadline || "Encuentra tu beca en dos clics"}
        </h1>
        <p className="mt-6 hidden max-w-[41rem] text-xl leading-normal text-paper/85 sm:block">
          {settings.heroSubheadline ||
            "Elige tu país y lo que quieres estudiar. Verás las becas a las que puedes postular y los pasos para pedirlas."}
        </p>

        {settings.heroImageUrl ? (
          <div className="absolute right-6 top-11 hidden h-61 w-50.5 overflow-hidden rounded-[92px/100px] shadow-[0_0_0_7px_#28466a,0_0_0_9px_#0a1f38] lg:block">
            {/* Framed on the glass of the aircraft window. */}
            <div className="absolute -left-[103px] -top-[18px] h-[285px] w-[404px]">
              <Image src={settings.heroImageUrl} alt={settings.heroImageAlt ?? ""} fill sizes="404px" priority className="object-cover" />
            </div>
          </div>
        ) : null}

        <Suspense fallback={<RouteSteps counts={counts} />}>
          <RouteFinder counts={counts} />
        </Suspense>
      </div>
    </section>
  );
}
