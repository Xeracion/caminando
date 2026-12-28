import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { RememberSubscription } from "@/components/subscriber-link";
import { getAccessibleExternalLinkProps } from "@/lib/a11y";
import { getNextWebinar } from "@/lib/data/webinar";

export const metadata: Metadata = {
  title: "Suscripción confirmada",
  robots: { index: false },
};

export const revalidate = 3600;

/** Where Kit sends people after they click the link in the confirmation email. */
export default function SuscripcionConfirmadaPage() {
  const webinar = getNextWebinar();
  return (
    <main>
      <RememberSubscription />
      <PageHeader title="Ya está: te escribo yo" dek="Tu suscripción está confirmada. Te enviaré becas y consejos para que no te pierdas ninguna." />
      <div className="mx-auto max-w-page px-6 pb-24">
        <h2 className="text-3xl font-medium">Tu Maleta para postular</h2>
        <p className="mt-3 max-w-xl text-lg text-ink-muted">
          Un plan de doce semanas, la carta de motivación comentada, las plantillas completas y el repaso final.
        </p>
        <Link href="/maleta" className="mt-6 inline-block bg-sun px-7 py-4 font-semibold text-navy-deep hover:bg-sun-deep">
          Abrir la Maleta
        </Link>
        {webinar ? (
          <p className="mt-12 max-w-xl border-t border-line pt-8 text-lg">
            El domingo {webinar.day} de {webinar.month}, a las {webinar.time} de España, la Embajada de Ecuador en España y yo
            hacemos un webinar gratis sobre becas. La inscripción va aparte:{" "}
            <a
              href={webinar.signUpUrl}
              {...getAccessibleExternalLinkProps("Inscríbete aquí en el webinar (se abre en una pestaña nueva)")}
              className="font-semibold text-navy-light underline underline-offset-4"
            >
              inscríbete aquí
            </a>
            .
          </p>
        ) : null}
        <p className={webinar ? "mt-6" : "mt-12"}>
          <Link href="/becas" className="font-semibold text-navy-light underline underline-offset-4">
            Buscar becas para tu país y tu nivel
          </Link>
        </p>
      </div>
    </main>
  );
}
