import type { Metadata } from "next";
import { CopyButton } from "@/components/copy-button";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Plantillas para postular a becas",
  description: "Estructura de carta de motivación, correo para pedir una recomendación y lista de documentos, listos para copiar.",
  alternates: { canonical: "/recursos" },
};

const TEMPLATES = [
  {
    title: "Carta de motivación",
    use: "Una estructura de cinco párrafos. Sustituye los corchetes y borra lo que no aplique.",
    text: `[Nombre del programa y de la beca]

Quiero trabajar en [problema concreto], que conozco por [experiencia directa].

En [lugar o proyecto] hice [acción]. El resultado fue [dato o cambio comprobable]. Ahí entendí que me falta [conocimiento o método].

Elijo este programa porque [asignatura, grupo o enfoque específico] me permite aprender justo eso. También me interesa [segundo motivo propio de esta universidad].

Al terminar, voy a [plan concreto, lugar y plazo]. Esto encaja con [objetivo que declara la beca] porque [relación].

Cumplo los requisitos de [título], [experiencia] e [idioma], y puedo empezar en [fecha].

[Nombre completo]`,
  },
  {
    title: "Correo para pedir una carta de recomendación",
    use: "Envíalo con semanas de margen y adjunta tu currículum y las bases.",
    text: `Asunto: Carta de recomendación para [beca], antes del [fecha]

Estimado/a [nombre]:

Voy a postular a [beca] para estudiar [programa] en [universidad]. ¿Podría escribirme una carta de recomendación?

Pienso en usted porque dirigió/evaluó [trabajo o asignatura], y la convocatoria valora [criterio].

Fecha límite: [fecha].
Cómo se envía: [plataforma, correo o carta firmada].
Idioma: [idioma].

Le adjunto mi currículum, las bases y un resumen de lo que hicimos juntos. Si no le es posible, le agradecería que me lo dijera para buscar otra opción a tiempo.

Muchas gracias,
[Nombre y teléfono]`,
  },
  {
    title: "Lista de documentos",
    use: "Una por cada beca. Comprueba siempre las bases: no todas piden lo mismo.",
    text: `Beca:
Fecha límite (y zona horaria):
Plazo interno de la universidad o entidad de mi país:

[ ] Pasaporte vigente
[ ] Título (¿apostilla? ¿traducción jurada?)
[ ] Expediente académico
[ ] Certificado de idioma (¿vigente en la fecha de cierre?)
[ ] Currículum en el formato pedido
[ ] Carta de motivación (extensión máxima: )
[ ] Recomendación 1 (pedida el: )
[ ] Recomendación 2 (pedida el: )
[ ] Prueba de experiencia laboral
[ ] Prueba de residencia
[ ] Comprobante de envío guardado`,
  },
];

export default function RecursosPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Recursos"
        title="Plantillas para copiar y completar"
        dek="Un punto de partida, no un texto final. Lo que convence es lo que solo tú puedes contar."
      />
      <div className="mx-auto max-w-page px-6 pb-24">
        {TEMPLATES.map((t) => (
          <section key={t.title} className="grid gap-x-14 gap-y-6 border-t border-line py-12 lg:grid-cols-[1fr_1.7fr]">
            <div>
              <h2 className="text-3xl font-medium">{t.title}</h2>
              <p className="mb-6 mt-3 text-ink-muted">{t.use}</p>
              <CopyButton text={t.text} label={t.title} />
            </div>
            <pre className="whitespace-pre-wrap bg-surface-2 p-6 font-body text-base leading-relaxed sm:p-8">{t.text}</pre>
          </section>
        ))}
      </div>
    </main>
  );
}
