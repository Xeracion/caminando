import Link from "next/link";
import { dateColumn } from "./opportunity-row";
import { SaveButton } from "./save-button";
import { ShareLink } from "./share-link";
import type { Recommendation } from "@/lib/recommend";
import { FUNDING_LABEL, type Country } from "@/lib/types";

/** One of the few grants chosen for someone: why it fits, what to check and the way to apply. */
export function RecommendedGrant({ recommendation, country, confirmed }: { recommendation: Recommendation; country?: Country; confirmed: boolean }) {
  const { opportunity: o, reasons, checks } = recommendation;
  const date = dateColumn(o);
  return (
    <li id={o.slug} className="scroll-mt-24 border-t border-line py-7 first:border-t-0 first:pt-0 sm:py-9">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {o.funding === "completa" ? (
          <span className="bg-sun px-2 py-0.5 text-sm font-bold text-navy-deep">{FUNDING_LABEL.completa}</span>
        ) : null}
        <span className="text-ink-muted first-letter:uppercase">{country?.name}</span>
        <span className={`font-data font-semibold ${date.urgent ? "text-urgent-text" : ""}`}>
          {o.closingDate ? "Cierra el " : ""}
          {date.main}
          {date.days ? `, quedan ${date.note}` : date.note ? `. ${date.note}` : ""}
        </span>
      </p>
      <h2 className="mt-2 text-[1.7rem] font-medium leading-[1.12] sm:text-4xl">{o.title}</h2>
      <ul className="mt-4 space-y-1.5 text-lg leading-snug">
        {reasons.map((reason) => (
          <li key={reason} className="grid grid-cols-[1.6rem_1fr]">
            <span aria-hidden="true" className="font-bold text-sun-deep">
              ✓
            </span>
            {reason}
          </li>
        ))}
      </ul>
      {checks.length > 0 ? (
        <p className="mt-3 pl-[1.6rem] text-ink-muted">
          <strong className="font-semibold text-ink">Comprueba:</strong> {checks.join(" ")}
        </p>
      ) : null}
      {o.reserved && !confirmed ? (
        <p className="mt-3 pl-[1.6rem] font-semibold text-navy-light">Beca de ventanilla: verás todos los detalles al confirmar tu correo.</p>
      ) : null}
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
        <Link
          href={`/oportunidades/${o.slug}`}
          className="w-full rounded-xl bg-navy px-7 py-3.5 text-center font-semibold text-paper transition-colors hover:bg-navy-light sm:w-auto"
        >
          Ver cómo pedirla<span className="sr-only">: {o.title}</span>
        </Link>
        <SaveButton slug={o.slug} title={o.title} className="py-2.5" />
        <ShareLink slug={o.slug} title={o.title} className="py-2.5">
          Compartir
        </ShareLink>
      </div>
    </li>
  );
}

/**
 * The rest of the grants, before the reader leaves an email. Only how many and where they are:
 * the names and the reasons stay on the server, and the blurred words are filler.
 */
export function MoreGrants({ countries }: { countries: string[] }) {
  return (
    <section className="border-t border-line py-7 sm:py-9">
      <h2 className="text-[1.7rem] font-medium leading-[1.12] sm:text-4xl">
        {countries.length === 1 ? "Tengo 1 más para ti" : `Tengo ${countries.length} más para ti`}
      </h2>
      <ul className="mt-5 space-y-5">
        {countries.map((country, i) => (
          <li key={i}>
            <span className="text-ink-muted first-letter:uppercase">{country}</span>
            <p aria-hidden="true" className="select-none font-display text-2xl font-medium blur-[6px]">
              {FILLER[i % FILLER.length]}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const FILLER = ["Aquí va el nombre de tu beca", "Esta también encaja contigo", "Y otra más que puede ser para ti"];
