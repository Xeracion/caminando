import Link from "next/link";
import { StepDot, routeHref } from "./route-finder";
import { nationalityName, nationalityPlural } from "@/lib/nationalities";
import type { Filters } from "@/lib/search";
import { LEVEL_LABEL, type StudyLevel } from "@/lib/types";

const LEVEL_PHRASE: Record<StudyLevel, string> = {
  pregrado: "de pregrado",
  maestria: "de maestría",
  doctorado: "de doctorado",
  investigacion: "de investigación",
  curso: "para cursos",
};

const STATUS_WORD: Record<string, string> = { abierta: "abierta", proxima: "próxima", cerrada: "cerrada" };

function headline(filters: Filters, total: number): string {
  if (total === 0 && filters.q) return `Sin resultados para “${filters.q}”`;
  const plural = total === 1 ? "" : "s";
  const status = STATUS_WORD[filters.estado ?? ""];
  const what = [`beca${plural}`, status ? `${status}${plural}` : null, LEVEL_PHRASE[filters.nivel as StudyLevel]].filter(Boolean).join(" ");
  const who = filters.nacionalidad ? nationalityPlural(filters.nacionalidad) : "latinoamericanos";
  return total === 0 ? `Sin becas confirmadas para ${who}` : `${total} ${what} para ${who}`;
}

/** The route again, now behind the reader: two answers given, the results as the third stop. */
export function RouteProgress({ filters, total }: { filters: Filters; total: number }) {
  const { nacionalidad, nivel } = filters;
  const level = LEVEL_LABEL[nivel as StudyLevel];
  const stops = [
    { done: Boolean(nacionalidad), label: nacionalidad ? nationalityName(nacionalidad) : "Tu país", href: routeHref(), of: "país" },
    { done: Boolean(level), label: level ?? "Qué estudiar", href: routeHref(nacionalidad), of: "nivel de estudios" },
    { label: "Tus becas" },
    { label: "Prepara y postula" },
  ];

  return (
    <header className="on-navy overflow-hidden bg-navy text-paper">
      <div className="mx-auto max-w-page px-6 pb-6 pt-5 lg:pb-11 lg:pt-12">
        <nav aria-label="Tu ruta">
          <ol className="flex flex-wrap gap-x-5 gap-y-1 lg:grid lg:grid-cols-4 lg:gap-0">
            {stops.map((s, i) => {
              const state = i === 2 ? "current" : s.done ? "done" : "next";
              const solid = i < 2 && s.done;
              return (
                <li key={s.of ?? s.label} aria-current={i === 2 ? "step" : undefined} className={`relative ${i > 1 ? "hidden lg:block" : ""}`}>
                  {i === 0 ? <span aria-hidden="true" className="absolute right-full top-[17px] hidden w-screen border-t-4 border-sun lg:block" /> : null}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-[17px] hidden border-t-4 border-sun lg:block ${solid ? "border-solid" : "border-dotted"} ${i === 3 ? "w-screen" : "w-full"}`}
                  />
                  <StepDot state={state} number={i + 1} className="hidden! h-[38px] w-[38px] lg:grid!" />
                  <span className="font-semibold text-sun lg:mt-2.5 lg:block lg:text-lg lg:text-paper">
                    {s.label}
                    {s.href ? (
                      <Link href={s.href} className="ml-2 inline-block py-1 text-base font-medium text-paper/85 underline underline-offset-4 hover:text-sun">
                        {s.done ? "Cambiar" : "Elegir"}
                        <span className="sr-only"> {s.of}</span>
                      </Link>
                    ) : null}
                  </span>
                </li>
              );
            })}
          </ol>
        </nav>
        <h1 className="mt-2 max-w-[44rem] text-4xl font-medium leading-[1.04] tracking-[-0.02em] lg:mt-6 lg:text-[3.9rem]">
          {headline(filters, total)}
        </h1>
      </div>
    </header>
  );
}
