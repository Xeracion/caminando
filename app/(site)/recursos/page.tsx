import type { Metadata } from "next";
import { CopyButton } from "@/components/copy-button";
import { NewsletterForm } from "@/components/newsletter-form";
import { PageHeader } from "@/components/page-header";
import { ForSubscribers } from "@/components/subscriber-link";
import { TEMPLATES } from "@/lib/data/templates";
import { isNewsletterEnabled } from "@/lib/newsletter";

export const metadata: Metadata = {
  title: "Plantillas para postular a becas",
  description: "Carta de motivación, correo para pedir una recomendación, lista de documentos y un plan de doce semanas para postular.",
  alternates: { canonical: "/recursos" },
};

const INSIDE = [
  "Un plan de doce semanas, contado hacia atrás desde el cierre",
  "La carta de motivación comentada, con frases vagas y su versión concreta",
  "Las tres plantillas completas, para copiar",
  "Un repaso final antes de enviar",
];

export default function RecursosPage() {
  // Without a newsletter nobody could subscribe, so nothing is held back.
  const locked = isNewsletterEnabled;

  return (
    <main>
      <PageHeader
        eyebrow="Recursos"
        title={locked ? "La Maleta para postular" : "Plantillas para copiar y completar"}
        dek={
          locked
            ? "Se abre al confirmar tu suscripción: todo lo que necesitas desde que eliges una beca hasta que la envías."
            : "Un punto de partida, no un texto final. Lo que convence es lo que solo tú puedes contar."
        }
      />
      <div className="mx-auto max-w-page px-6 pb-24">
        {locked ? (
          <section className="mb-16 grid gap-x-16 gap-y-8 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-medium">Qué lleva dentro</h2>
              <ul className="mt-5 list-disc space-y-2.5 pl-5 text-lg marker:text-sun-deep">
                {INSIDE.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div id="maleta" className="scroll-mt-24">
              <h2 className="mb-5 text-3xl font-medium">Suscríbete y ábrela</h2>
              <ForSubscribers>
                <NewsletterForm className="" />
              </ForSubscribers>
            </div>
          </section>
        ) : null}

        {TEMPLATES.map((t) => (
          <section key={t.id} className="grid gap-x-14 gap-y-6 border-t border-line py-12 lg:grid-cols-[1fr_1.7fr]">
            <div>
              <h2 className="text-3xl font-medium">{t.title}</h2>
              <p className="mb-6 mt-3 text-ink-muted">{t.use}</p>
              {locked ? null : <CopyButton text={t.text} label={t.title} />}
            </div>
            <div className="bg-surface-2 p-6 sm:p-8">
              <pre className="whitespace-pre-wrap font-body text-base leading-relaxed">{locked ? t.preview : t.text}</pre>
              {locked ? (
                <p className="mt-5 border-t border-line-strong pt-4">
                  Sigue en la Maleta.{" "}
                  <a href="#maleta" className="font-semibold text-navy-light underline underline-offset-4">
                    Suscríbete para verla completa
                  </a>
                </p>
              ) : null}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
