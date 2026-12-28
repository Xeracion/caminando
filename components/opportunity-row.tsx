import Link from "next/link";
import { CATEGORY_LABEL, FUNDING_LABEL, LEVEL_LABEL, type Country, type Opportunity, type OpportunityCategory } from "@/lib/types";
import { formatClosingDate, formatShortDate } from "@/lib/dates";
import { getLifecycle, type LifecycleStatus } from "@/lib/lifecycle";
import { ReservedLine } from "./reserved-line";
import { SaveButton } from "./save-button";
import { ShareLink } from "./share-link";
import { RichSummary } from "./rich-summary";

export const APPLY_LABEL: Record<OpportunityCategory, string> = {
  beca: "Solicitar esta beca",
  trabajo: "Postular a este empleo",
  migracion: "Ver fuente oficial",
};

const VIEW_LABEL: Record<OpportunityCategory, string> = { beca: "Ver beca", trabajo: "Ver empleo", migracion: "Ver guía" };

/** For the navy header of the detail page. */
const STATUS_STYLE: Record<LifecycleStatus, string> = {
  "por-cerrar": "bg-urgent-bg px-2 py-0.5 text-urgent-text",
  abierta: "text-sun",
  proxima: "text-sun",
  consultar: "text-paper",
  cerrada: "text-paper/80",
};

export function StatusLabel({ opportunity }: { opportunity: Opportunity }) {
  if (opportunity.category === "migracion") {
    return opportunity.lastReviewed ? (
      <span className="font-data text-paper/80">
        Guía revisada el {formatClosingDate(opportunity.lastReviewed)}
      </span>
    ) : null;
  }
  const { status, label } = getLifecycle(opportunity);
  return <span className={`font-data font-semibold ${STATUS_STYLE[status]}`}>{label}</span>;
}

/** What the date column says: the deadline when there is one, the state of the call otherwise. */
export function dateColumn(o: Opportunity): { main: string; note?: string; urgent?: boolean; days?: boolean } {
  if (o.category === "migracion") {
    return { main: "Guía", note: o.lastReviewed ? `Revisada el ${formatShortDate(o.lastReviewed)}` : undefined };
  }
  const { status, daysLeft } = getLifecycle(o);
  // Only notes short enough to read as a caption; the rest wait in the detail page.
  const shortNote = o.deadlineNote && o.deadlineNote.length <= 48 ? o.deadlineNote : undefined;
  if (daysLeft !== undefined && o.closingDate) {
    const note = daysLeft === 0 ? "Cierra hoy" : daysLeft === 1 ? "Cierra mañana" : `${daysLeft} días`;
    return { main: formatShortDate(o.closingDate), note, urgent: status === "por-cerrar", days: daysLeft > 1 };
  }
  switch (status) {
    case "proxima":
      return { main: "Pronto", note: o.openingDate ? `Abre el ${formatShortDate(o.openingDate)}` : (shortNote ?? "Aún no abre") };
    case "cerrada":
      return { main: "Cerrada", note: o.closingDate ? `Cerró el ${formatClosingDate(o.closingDate)}` : undefined };
    case "consultar":
      return { main: "Consultar", note: shortNote ?? "Revisa el plazo en la ficha" };
    default:
      return { main: "Abierta", note: shortNote ?? "Revisa el plazo en la ficha" };
  }
}

/** One line of the directory: when it closes, what it pays, where it is. */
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
  // Amounts keep their unit on the same line.
  const coverage = (o.fundingNote ?? (o.funding ? FUNDING_LABEL[o.funding] : undefined))?.replace(/ (?=[€£%])/g, "\u00a0");
  const level = o.level ?? o.levels?.map((l) => LEVEL_LABEL[l]).join(", ");
  const place = [showCategory ? CATEGORY_LABEL[o.category] : null, country?.name, level].filter(Boolean).join(" · ");
  const date = dateColumn(o);

  return (
    <article id={o.slug} className="group relative scroll-mt-24 grid grid-cols-[5.25rem_minmax(0,1fr)] gap-x-3 border-t border-line py-5 sm:grid-cols-[9rem_minmax(0,1fr)_6.5rem] sm:gap-x-6 sm:py-6">
      <div>
        <p className="font-data font-bold sm:font-display sm:text-[2rem] sm:font-medium sm:leading-none">{date.main}</p>
        {date.note ? (
          <p className={`mt-1 text-sm leading-snug sm:mt-2 ${date.urgent ? "font-semibold text-urgent-text" : "text-ink-muted"}`}>
            {/* On phones the column only fits the number. */}
            {date.days ? <span className="sr-only sm:not-sr-only">Quedan </span> : null}
            {date.note}
          </p>
        ) : null}
      </div>

      <div>
        {o.funding === "completa" ? (
          <p className="mb-1.5">
            <span className="bg-sun px-2 py-0.5 text-sm font-bold text-navy-deep">{FUNDING_LABEL.completa}</span>
          </p>
        ) : null}
        <Heading className="text-[1.35rem] font-medium leading-[1.15] sm:text-[1.7rem]">
          <Link
            href={`/oportunidades/${o.slug}`}
            className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:text-navy-light group-hover:underline"
          >
            {o.title}
          </Link>
        </Heading>
        {o.reserved ? (
          <ReservedLine>
            <RichSummary value={o.summary} className="mt-1.5 line-clamp-2 max-w-2xl" />
          </ReservedLine>
        ) : coverage ? (
          <p className="mt-1.5">{coverage}</p>
        ) : (
          <RichSummary value={o.summary} className="mt-1.5 line-clamp-2 max-w-2xl" />
        )}
        {place ? <p className="mt-0.5 text-ink-muted first-letter:uppercase">{place}</p> : null}
        {similar.length > 0 ? (
          <p className="relative z-10 mt-2 text-sm text-ink-muted">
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
      </div>

      <div className="col-start-2 sm:col-start-3">
        <span
          aria-hidden="true"
          className="hidden border-[1.5px] border-navy py-2.5 text-center font-bold text-navy transition-colors group-hover:border-sun group-hover:bg-sun sm:block"
        >
          {VIEW_LABEL[o.category]}
        </span>
        {o.category === "beca" ? (
          <div className="relative z-10 -ml-1 mt-1 flex gap-x-5 text-sm sm:ml-0 sm:flex-col sm:items-center">
            <SaveButton slug={o.slug} title={o.title} className="px-1 py-2.5 sm:py-1.5" />
            <ShareLink slug={o.slug} title={o.title} className="px-1 py-2.5 sm:py-1.5">
              Compartir
            </ShareLink>
          </div>
        ) : null}
      </div>
    </article>
  );
}
