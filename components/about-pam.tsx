import Link from "next/link";
import { EditorialPhoto } from "./editorial-photo";
import { getSiteSettings } from "@/lib/data/site-settings";

export async function AboutPam() {
  const settings = await getSiteSettings();

  return (
    <section id="sobre-pam" className="on-wine bg-wine py-20 text-paper sm:py-28">
      <div
        className={`mx-auto grid max-w-6xl gap-12 px-6 ${settings.founderImageUrl ? "lg:grid-cols-[0.8fr_1fr] lg:items-center" : ""}`}
      >
        <EditorialPhoto
          src={settings.founderImageUrl}
          alt={settings.founderImageAlt ?? "Pam Guerrero"}
          dataAttribute={settings.founderImageDataAttribute}
          tone="warm"
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="aspect-[4/5]"
        />

        <div>
          {settings.aboutTeaserEyebrow ? <p className="mb-4 text-paper/80">{settings.aboutTeaserEyebrow}</p> : null}
          <h2 className="text-4xl font-medium tracking-[-0.01em] sm:text-5xl">
            {settings.aboutTeaserTitle || "Un proyecto de Pam Guerrero"}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/85">
            {settings.aboutTeaserBody1 || (
              <>
                Caminando.lat nació de una pregunta simple que Pam escuchaba una y otra vez: &ldquo;¿cómo le
                hiciste?&rdquo;. Después de construir su propio camino fuera de Latinoamérica, decidió convertir lo
                que aprendió —becas reales, procesos de visa, lo que nadie cuenta— en una plataforma para que ese
                primer paso no dependa de tener el contacto correcto.
              </>
            )}
          </p>
          <p className="mt-4 max-w-xl text-paper/85">
            {settings.aboutTeaserBody2 ||
              "La misión es simple: que ningún latinoamericano con talento se quede sin intentarlo por no saber que la oportunidad ya existía."}
          </p>
          <Link href="/sobre-pam" className="mt-8 inline-block font-semibold text-paper underline underline-offset-4">
            {settings.aboutTeaserLinkLabel || "Conoce más sobre Pam"}
          </Link>
        </div>
      </div>
    </section>
  );
}
