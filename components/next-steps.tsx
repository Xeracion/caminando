import Link from "next/link";
import { EditorialPhoto } from "./editorial-photo";
import { getSiteSettings } from "@/lib/data/site-settings";

const STEPS = [
  {
    title: "Elige tres o cuatro",
    text: "Mejor pocas solicitudes bien hechas que muchas a medias.",
    link: { href: "/guias/como-elegir-a-que-becas-postular", label: "Cómo elegir" },
  },
  {
    title: "Pide tus documentos",
    text: "Empieza por los que no dependen de ti.",
    link: { href: "/guias/documentos-para-postular-a-una-beca", label: "En qué orden pedirlos" },
  },
  {
    title: "Escribe la carta",
    text: "Responde a lo que busca quien la lee.",
    link: { href: "/guias/carta-de-motivacion-para-una-beca", label: "Qué tiene que decir" },
  },
  { title: "Postula en la web oficial", text: "Cada beca lleva su enlace directo." },
];

/** The last stretch of the route. `from` skips the steps already behind the reader. */
export async function NextSteps({ from = 0, id, className = "" }: { from?: number; id?: string; className?: string }) {
  const settings = await getSiteSettings();
  const steps = STEPS.slice(from);
  return (
    <section id={id} className={`scroll-mt-24 bg-surface-2 p-7 ${className}`}>
      <h2 className="text-3xl font-medium leading-tight">Qué hacer ahora</h2>
      <ol className="mt-5">
        {steps.map((s, i) => (
          <li key={s.title} className="relative pb-6 pl-11 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute left-0.5 top-1 z-10 h-5 w-5 rounded-full border-2 ${i === 0 ? "border-sun bg-sun" : "border-navy bg-surface-2"}`}
            />
            {i < steps.length - 1 ? (
              <span aria-hidden="true" className="absolute -bottom-1 left-[10.5px] top-6 border-l-[3px] border-dotted border-sun-deep" />
            ) : null}
            <h3 className="font-body text-lg font-bold leading-snug">{s.title}</h3>
            <p className="mt-0.5 text-ink-muted">{s.text}</p>
            {s.link ? (
              <Link href={s.link.href} className="mt-0.5 inline-block font-semibold text-navy-light underline underline-offset-4">
                {s.link.label}
              </Link>
            ) : null}
          </li>
        ))}
      </ol>
      <div className="mt-6 flex items-center gap-3.5 border-t border-line-strong pt-5 leading-snug">
        <EditorialPhoto
          src={settings.founderImageUrl}
          alt={settings.founderImageAlt ?? "Pam Guerrero"}
          sizes="9rem"
          className="h-18 w-15 shrink-0 [&_img]:origin-[52%_38%] [&_img]:scale-[1.75]"
        />
        <p>
          Soy{" "}
          <Link href="/sobre-pam" className="font-semibold text-navy-light underline underline-offset-4">
            Pam Guerrero
          </Link>
          . Gané cinco becas y te guío con la tuya.
        </p>
      </div>
    </section>
  );
}
