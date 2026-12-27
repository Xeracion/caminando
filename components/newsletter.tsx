import { NewsletterForm } from "./newsletter-form";
import { getAccessibleExternalLinkProps } from "@/lib/a11y";
import { isNewsletterEnabled } from "@/lib/newsletter";
import { PAM_GUERRERO_INSTAGRAM } from "@/lib/pam-guerrero";

export function Newsletter({ title, body }: { title?: string; body?: string }) {
  return (
    <section id="newsletter" className="mx-auto max-w-page px-6 py-20 sm:py-28">
      {isNewsletterEnabled ? (
        <>
          <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.01em] sm:text-5xl">
            {title || "Una oportunidad nueva cada semana, directo a tu correo."}
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            {body || "Sin spam, sin ruido. Puedes darte de baja cuando quieras."}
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
              href={PAM_GUERRERO_INSTAGRAM}
              {...getAccessibleExternalLinkProps("Instagram de Pam Guerrero (se abre en una pestaña nueva)")}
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
