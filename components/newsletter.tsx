import { NewsletterForm } from "./newsletter-form";
import { getAccessibleExternalLinkProps } from "@/lib/a11y";
import { isNewsletterEnabled } from "@/lib/newsletter";
import { CAMINANDO_INSTAGRAM } from "@/lib/pam-guerrero";

/** `compact` is the shorter invitation at the end of the grant pages; it stays out while there is no newsletter. */
export function Newsletter({ title, body, compact = false }: { title?: string; body?: string; compact?: boolean }) {
  if (compact) {
    return isNewsletterEnabled ? (
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-page gap-x-16 px-6 py-14 lg:grid-cols-2 lg:py-16">
          <div>
            <h2 className="text-3xl font-medium sm:text-4xl">Suscríbete para que no te pierdas ninguna beca</h2>
            <p className="mt-3 text-lg text-ink-muted">Te escribo cada semana y, al suscribirte, te llevas mi Maleta para postular.</p>
          </div>
          <NewsletterForm className="mt-6 lg:mt-1" />
        </div>
      </section>
    ) : null;
  }

  return (
    <section id="newsletter" className="mx-auto max-w-page px-6 py-20 sm:py-28">
      {isNewsletterEnabled ? (
        <>
          <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.01em] sm:text-5xl">
            {title || "Suscríbete para que no te pierdas ninguna beca"}
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            {body || "Te escribo cada semana y, al suscribirte, te llevas mi Maleta para postular: plan de doce semanas, carta comentada y plantillas."}
          </p>
          <NewsletterForm />
        </>
      ) : (
        <>
          <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.01em] sm:text-5xl">
            El boletín y las alertas llegan pronto.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink-muted">
            Mientras tanto, las convocatorias nuevas se anuncian en{" "}
            <a
              href={CAMINANDO_INSTAGRAM}
              {...getAccessibleExternalLinkProps("Instagram de Caminando.lat (se abre en una pestaña nueva)")}
              className="font-semibold text-navy-light underline underline-offset-4"
            >
              Instagram
            </a>
            .
          </p>
        </>
      )}
    </section>
  );
}
