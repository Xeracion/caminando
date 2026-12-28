import Image from "next/image";
import Link from "next/link";
import { ProfileForm } from "./profile-form";
import { getOpportunities } from "@/lib/data/opportunities";
import { getSiteSettings } from "@/lib/data/site-settings";
import { isActiveOrClosing } from "@/lib/lifecycle";

/** The home page is one question: who are you, so I can show you only your grants. */
export async function Hero() {
  const [settings, opportunities] = await Promise.all([getSiteSettings(), getOpportunities()]);
  const current = opportunities.filter((o) => o.category === "beca" && isActiveOrClosing(o)).length;

  return (
    <section className="on-navy bg-navy text-paper">
      <div className="mx-auto max-w-page px-6 pb-12 pt-10 sm:pb-20 sm:pt-16 lg:pb-24">
        <div className="flex items-center justify-between gap-12">
          <div>
            <h1 className="max-w-[46rem] text-[2.9rem] font-medium leading-none tracking-[-0.025em] sm:text-7xl lg:text-[5.75rem] lg:leading-[0.98]">
              {settings.heroHeadline || "Deja de dar vueltas"}
            </h1>
            <p className="mt-5 max-w-[36rem] text-balance font-display text-[1.75rem] leading-[1.15] text-sun sm:mt-6 sm:text-4xl">
              {settings.heroSubheadline || "Te llevo a las becas que son para ti"}
            </p>
          </div>
          {settings.heroImageUrl ? (
            <div className="relative mr-3 hidden h-73 w-60 shrink-0 overflow-hidden rounded-[110px/120px] shadow-[0_0_0_8px_#28466a,0_0_0_11px_#0a1f38] lg:block">
              {/* Framed on the glass of the aircraft window. */}
              <div className="absolute -left-[122px] -top-[21px] h-[339px] w-[480px]">
                <Image src={settings.heroImageUrl} alt={settings.heroImageAlt ?? ""} fill sizes="480px" priority className="object-cover" />
              </div>
            </div>
          ) : null}
        </div>
        <div className="mt-8 sm:mt-12">
          <h2 className="mb-3 font-body text-lg font-semibold">Cuéntame de ti</h2>
          <ProfileForm />
        </div>
        <p className="mt-6">
          Con eso reviso {current} becas vigentes y te elijo entre 3 y 5. ¿Prefieres buscar por tu cuenta?{" "}
          <Link href="/becas" className="inline-block py-1 font-semibold text-sun underline underline-offset-4">
            Ver todas las becas
          </Link>
        </p>
      </div>
    </section>
  );
}
