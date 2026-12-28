import type { Metadata } from "next";
import { CopyButton } from "@/components/copy-button";
import { PageHeader } from "@/components/page-header";
import { FINAL_CHECK, LETTER_NOTES, TEMPLATES, TWELVE_WEEKS } from "@/lib/data/templates";

// For subscribers: reached from the confirmation page and the emails, never from search engines.
export const metadata: Metadata = {
  title: "Maleta para postular",
  description: "Plan de doce semanas, carta comentada, plantillas y repaso final.",
  robots: { index: false },
};

const SECTION = "grid gap-x-14 gap-y-6 border-t border-line py-12 lg:grid-cols-[1fr_1.7fr]";

export default function MaletaPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Para suscriptores"
        title="Maleta para postular"
        dek="Lo que necesitas desde que eliges una beca hasta que la envías. Guarda esta página para volver cuando quieras."
      />
      <div className="mx-auto max-w-page px-6 pb-24">
        <section className={SECTION}>
          <div>
            <h2 className="text-3xl font-medium">Tu plan de doce semanas</h2>
            <p className="mt-3 text-ink-muted">
              Cuenta hacia atrás desde la fecha de cierre. Si tienes menos tiempo, empieza por lo que depende de otras personas.
            </p>
          </div>
          <ol>
            {TWELVE_WEEKS.map((w) => (
              <li key={w.when} className="grid gap-x-6 gap-y-1 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_1fr]">
                <span className="font-data font-semibold">{w.when}</span>
                <div>
                  <h3 className="font-display text-2xl leading-snug">{w.title}</h3>
                  <p className="mt-1 text-ink-muted">{w.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={SECTION}>
          <div>
            <h2 className="text-3xl font-medium">La carta, comentada</h2>
            <p className="mt-3 text-ink-muted">
              Cuatro frases que suelen quedar vagas y cómo hacerlas concretas. Los ejemplos son inventados: úsalos para
              ver la diferencia, no para copiarlos.
            </p>
          </div>
          <div>
            {LETTER_NOTES.map((n) => (
              <div key={n.title} className="border-t border-line py-6 first:border-t-0 first:pt-0">
                <h3 className="font-display text-2xl">{n.title}</h3>
                <p className="mt-3 text-ink-muted">
                  <span className="font-semibold">Vaga: </span>«{n.weak}»
                </p>
                <p className="mt-2 border-l-[3px] border-sun pl-4 text-lg">
                  <span className="font-semibold">Concreta: </span>«{n.strong}»
                </p>
                <p className="mt-3">{n.why}</p>
              </div>
            ))}
          </div>
        </section>

        {TEMPLATES.map((t) => (
          <section key={t.id} id={t.id} className={`scroll-mt-24 ${SECTION}`}>
            <div>
              <h2 className="text-3xl font-medium">{t.title}</h2>
              <p className="mb-6 mt-3 text-ink-muted">{t.use}</p>
              <CopyButton text={t.text} label={t.title} />
            </div>
            <pre className="whitespace-pre-wrap bg-surface-2 p-6 font-body text-base leading-relaxed sm:p-8">{t.text}</pre>
          </section>
        ))}

        <section className={SECTION}>
          <div>
            <h2 className="text-3xl font-medium">Repaso antes de enviar</h2>
            <p className="mt-3 text-ink-muted">Cinco minutos que pueden salvar meses de trabajo.</p>
          </div>
          <ul className="list-disc space-y-3 pl-5 text-lg marker:text-sun-deep">
            {FINAL_CHECK.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
