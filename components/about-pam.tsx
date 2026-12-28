import Link from "next/link";
import { EditorialPhoto } from "./editorial-photo";
import { getSiteSettings } from "@/lib/data/site-settings";

export async function AboutPam() {
  const settings = await getSiteSettings();

  return (
    <section id="sobre-pam" className="on-navy bg-navy py-20 text-paper sm:py-28">
      <div
        className={`mx-auto grid max-w-page gap-12 px-6 ${settings.founderImageUrl ? "lg:grid-cols-[0.8fr_1fr] lg:items-center" : ""}`}
      >
        <EditorialPhoto
          src={settings.founderImageUrl}
          alt={settings.founderImageAlt ?? "Pam Guerrero"}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="aspect-[4/5]"
        />

        <div>
          {settings.aboutTeaserEyebrow ? <p className="mb-4 text-paper/80">{settings.aboutTeaserEyebrow}</p> : null}
          <h2 className="text-4xl font-medium tracking-[-0.01em] sm:text-5xl">
            {settings.aboutTeaserTitle || "Gané cinco becas. Ahora te guío con la tuya."}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/85">
            {settings.aboutTeaserBody1 ||
              "Soy Pam Guerrero. Gané becas para estudiar en Ecuador, en la Universidad de Girona, en China y en Malta, y hace poco una de la Unión Europea. Soy doctora en Turismo y fui docente universitaria en Ecuador."}
          </p>
          <p className="mt-4 max-w-xl text-paper/85">
            {settings.aboutTeaserBody2 ||
              "Mi misión es simple: que ningún latinoamericano con talento se quede sin intentarlo por no saber que la oportunidad ya existía."}
          </p>
          <Link href="/sobre-pam" className="mt-8 inline-block font-semibold text-paper underline underline-offset-4">
            {settings.aboutTeaserLinkLabel || "Conoce mi historia"}
          </Link>
        </div>
      </div>
    </section>
  );
}
