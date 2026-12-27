import Link from "next/link";
import { CATEGORY_LABEL, FUNDING_LABEL, type Country, type Opportunity, type OpportunityCategory } from "@/lib/types";
import { formatClosingDate } from "@/lib/dates";
import { getLifecycle, type LifecycleStatus } from "@/lib/lifecycle";
import { SaveButton } from "./save-button";
import { RichSummary } from "./rich-summary";

export const APPLY_LABEL: Record<OpportunityCategory, string> = {
  beca: "Solicitar esta beca",
  trabajo: "Postular a este empleo",
  migracion: "Ver fuente oficial",
};

const STATUS_STYLE: Record<LifecycleStatus, string> = {
  "por-cerrar": "bg-urgent-bg px-2 py-0.5 text-urgent-text",
  abierta: "text-navy-light",
  proxima: "text-ink",
  consultar: "text-ink",
  cerrada: "text-ink-muted",
};

export function StatusLabel({ opportunity }: { opportunity: Opportunity }) {
  if (opportunity.category === "migracion") {
    return opportunity.lastReviewed ? (
      <span className="font-data text-sm text-ink-muted">
        Guía revisada el {formatClosingDate(opportunity.lastReviewed)}
      </span>
    ) : null;
  }
  const { status, label } = getLifecycle(opportunity);
  return <span className={`font-data text-sm font-semibold ${STATUS_STYLE[status]}`}>{label}</span>;
}

/** One line of the directory. Rows separated by rules instead of a grid of cards. */
export function OpportunityRow({
  opportunity: o,
  country,
  similar = [],
  showCategory = false,
  headingLevel: Heading = "h3",
}: {
  opportunity: Opportunity;
  /** Resolved by the caller, which keeps this component usable from the client-side explorer. */
  country?: Country;
  similar?: Opportunity[];
  showCategory?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const coverage = o.fundingNote ?? (o.funding ? FUNDING_LABEL[o.funding] : undefined);
  const place = [showCategory ? CATEGORY_LABEL[o.category] : null, country?.name].filter(Boolean).join(", ");

  return (
    <article className="group relative grid gap-x-10 gap-y-3 border-t border-line py-7 md:grid-cols-[minmax(0,1fr)_13rem]">
      <div>
        {place ? <p className="text-sm text-ink-muted first-letter:uppercase">{place}</p> : null}
        <Heading className="mt-1 text-2xl font-medium leading-snug">
          <Link
            href={`/oportunidades/${o.slug}`}
            className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:text-navy-light group-hover:underline"
          >
            {o.title}
          </Link>
        </Heading>
        <RichSummary value={o.summary} className="mt-2 line-clamp-2 max-w-2xl text-ink-muted" />
      </div>

      <div className="flex flex-col items-start gap-1 md:pt-6">
        <StatusLabel opportunity={o} />
        {o.closingDate ? (
          <p className="font-data text-sm text-ink-muted">Cierre: {formatClosingDate(o.closingDate)}</p>
        ) : null}
        {o.level ? <p className="mt-2 text-sm">{o.level}</p> : null}
        {coverage ? <p className="text-sm">{coverage}</p> : null}
        {o.category === "beca" ? (
          <SaveButton slug={o.slug} title={o.title} className="relative z-10 -ml-1 mt-1 px-1 py-1.5 text-sm" />
        ) : null}
      </div>

      {similar.length > 0 ? (
        <p className="relative z-10 text-sm text-ink-muted md:col-span-2">
          Alternativas vigentes:{" "}
          {similar.map((s, i) => (
            <span key={s.slug}>
              {i > 0 ? "; " : ""}
              <Link href={`/oportunidades/${s.slug}`} className="text-navy-light underline underline-offset-2">
                {s.title}
              </Link>
            </span>
          ))}
        </p>
      ) : null}
    </article>
  );
}
