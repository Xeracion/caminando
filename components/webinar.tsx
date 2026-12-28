import { NewsletterForm } from "./newsletter-form";
import { getAccessibleExternalLinkProps } from "@/lib/a11y";
import { getNextWebinar } from "@/lib/data/webinar";
import { isNewsletterEnabled } from "@/lib/newsletter";

/** Signing up happens in the embassy's form; subscribing is a separate invitation beside it. */
export function Webinar() {
  const webinar = getNextWebinar();
  if (!webinar) return null;
  return (
    <section id="webinar" className="scroll-mt-20 border-y border-line-strong bg-surface-2">
      <div className="mx-auto grid max-w-page gap-x-16 gap-y-12 px-6 py-12 lg:grid-cols-[1.35fr_1fr] lg:py-16">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-[auto_1fr]">
          <p className="flex items-baseline gap-3 self-start border-t-4 border-sun pt-3 leading-none sm:block">
            <span className="font-display text-6xl font-medium sm:block sm:text-7xl">{webinar.day}</span>
            <span className="font-semibold sm:mt-2 sm:block">de {webinar.month}</span>
          </p>
          <div>
            <h2 className="text-3xl font-medium leading-tight sm:text-4xl">
              Webinar gratis: la Embajada de Ecuador en España y yo te hablamos de becas
            </h2>
            <p className="mt-4 text-lg">
              Dónde están, cómo entender los requisitos, cómo se postula y qué hacer si la beca no lo cubre todo. Está
              pensado para ecuatorianos que viven en España.
            </p>
            <p className="mt-3 text-ink-muted">
              Domingo a las {webinar.time}, hora de España. En línea, unos 40 minutos y tus preguntas al final.
            </p>
            <a
              href={webinar.signUpUrl}
              {...getAccessibleExternalLinkProps("Inscribirme en el webinar (se abre en una pestaña nueva)")}
              className="mt-6 inline-block bg-sun px-7 py-4 font-semibold text-navy-deep hover:bg-sun-deep"
            >
              Inscribirme en el webinar
            </a>
          </div>
        </div>
        {isNewsletterEnabled ? (
          <div className="border-t border-line-strong pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <h3 className="text-2xl font-medium">Y suscríbete para que no te pierdas ninguna beca</h3>
            <NewsletterForm className="mt-5" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
