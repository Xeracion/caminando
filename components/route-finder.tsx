"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { NATIONALITIES } from "@/lib/nationalities";
import { LEVEL_LABEL, type StudyLevel } from "@/lib/types";

/** Confirmed current grants by nationality code and level. */
export type LevelCounts = Record<string, Record<string, number>>;

/** Home address with the first stop already answered. */
export const routeHref = (code?: string) => (code ? `/?de=${code}#ruta` : "/#ruta");

type StepState = "done" | "current" | "next";

const DOT_STYLE: Record<StepState, string> = {
  done: "border-sun bg-sun text-navy-deep",
  current: "border-sun bg-sun text-navy-deep shadow-[0_0_0_6px_rgba(245,185,61,0.22)] lg:shadow-[0_0_0_8px_rgba(245,185,61,0.22)]",
  next: "border-sun bg-navy text-sun",
};

/** Height of each stop along the climbing line, from lg. */
const RISE = ["lg:mt-[78px]", "lg:mt-[66px]", "lg:mt-[38px]", "lg:mt-0"];

export function StepDot({ state, number, className = "" }: { state: StepState; number: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative z-10 grid shrink-0 place-items-center rounded-full border-2 font-bold ${DOT_STYLE[state]} ${className}`}
    >
      {state === "done" ? "✓" : number}
    </span>
  );
}

function Step({
  number,
  state,
  title,
  aside,
  text,
  children,
}: {
  number: number;
  state: StepState;
  title: string;
  aside?: ReactNode;
  text?: string;
  children?: ReactNode;
}) {
  const last = number === 4;
  return (
    <li
      aria-current={state === "current" ? "step" : undefined}
      className={`relative pl-[2.9rem] lg:flex lg:flex-col lg:pb-0 lg:pl-0 ${last ? "" : "pb-6"} ${children ? "lg:row-span-2" : ""}`}
    >
      {last ? null : (
        <span
          aria-hidden="true"
          className={`absolute -bottom-1 left-[15px] top-8 border-l-4 border-sun lg:hidden ${state === "done" ? "border-solid" : "border-dotted"}`}
        />
      )}
      <StepDot
        state={state}
        number={number}
        className={`absolute! left-0 top-0 h-[34px] w-[34px] lg:static! lg:h-[46px] lg:w-[46px] lg:text-xl ${RISE[number - 1]}`}
      />
      <div className={`lg:absolute lg:left-0 lg:right-0 ${children ? "lg:static lg:mt-[31px]" : "lg:top-[135px]"}`}>
        {children ? (
          <div className="route-panel lg:mr-[10.3%] lg:bg-paper lg:px-8 lg:pb-7 lg:pt-7 lg:text-ink">
            <h2 id={`paso-${number}`} tabIndex={-1} className="scroll-mt-28 text-2xl font-medium leading-[34px] outline-none lg:text-4xl lg:leading-tight">
              {title}
            </h2>
            <div className="mt-2.5 bg-paper px-3.5 py-1.5 text-ink lg:mt-3 lg:p-0">{children}</div>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-medium leading-[34px] lg:pr-6 lg:text-[1.7rem] lg:leading-[1.1]">
              {title}
              {aside ? <span className="ml-3 font-body text-base lg:ml-0 lg:mt-2 lg:block">{aside}</span> : null}
            </h2>
            {text ? <p className="mt-1 hidden text-paper/80 sm:block lg:mt-2.5 lg:pr-6 lg:leading-[1.45]">{text}</p> : null}
          </>
        )}
      </div>
    </li>
  );
}

const OPTION =
  "flex items-center justify-between gap-2 border-b border-line font-medium leading-tight transition-colors hover:bg-sun focus-visible:bg-sun active:bg-sun group -mx-2 px-2";

function Arrow() {
  return (
    <span aria-hidden="true" className="hidden opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 sm:inline">
      →
    </span>
  );
}

function Line({ current }: { current: 1 | 2 }) {
  const done = current === 1 ? "M-600 150C-300 150-60 107 23 101" : "M-600 150C-300 150-60 107 23 101C90 96 160 92 233 89";
  const ahead = current === 1 ? "M23 101C250 75 480 123 703 89S820 79 913 61" : "M233 89C450 72 700 92 913 61";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1280 155"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-0 hidden h-[155px] w-full overflow-visible lg:block"
      fill="none"
      stroke="var(--color-sun)"
      strokeWidth="4"
      strokeLinecap="round"
    >
      <path d={done} vectorEffect="non-scaling-stroke" />
      <path d={`${ahead}S1050 49 1123 23S1182-3 1179-27`} strokeDasharray="1 13" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/**
 * Every option is a real link to the results, so the route also works before
 * JavaScript loads; with it, choosing a country opens the second stop in place.
 */
export function RouteSteps({
  counts,
  code,
  onCountry,
}: {
  counts: LevelCounts;
  code?: string;
  onCountry?: (event: MouseEvent, code?: string) => void;
}) {
  const country = NATIONALITIES.find((n) => n.code === code);
  const current = country ? 2 : 1;

  return (
    <div data-current={current} className="route-grid relative mt-7 lg:mt-3">
      <Line current={current} />
      <ol className="contents">
        {country ? (
          <Step
            number={1}
            state="done"
            title={country.name}
            aside={
              <Link href="/#ruta" onClick={(e) => onCountry?.(e)} className="text-paper/85 underline underline-offset-4 hover:text-sun">
                Cambiar<span className="sr-only"> de país</span>
              </Link>
            }
          />
        ) : (
          <Step number={1} state="current" title="¿De dónde eres?">
            <ul className="columns-2 gap-x-7 sm:columns-3">
              {NATIONALITIES.map((n) => (
                <li key={n.code} className="break-inside-avoid">
                  <Link href={`/becas?nacionalidad=${n.code}`} onClick={(e) => onCountry?.(e, n.code)} className={`${OPTION} h-10 lg:h-[37px]`}>
                    {n.code === "DO" ? "Rep. Dominicana" : n.name}
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </Step>
        )}

        {country ? (
          <Step number={2} state="current" title="¿Qué quieres estudiar?">
            <ul>
              {(Object.keys(LEVEL_LABEL) as StudyLevel[]).map((level) => {
                const count = counts[country.code][level];
                return (
                  <li key={level}>
                    <Link href={`/becas?nacionalidad=${country.code}&nivel=${level}`} className={`${OPTION} h-[52px] text-lg`}>
                      {LEVEL_LABEL[level]}
                      <span className="font-data text-base text-ink-muted group-hover:text-ink">
                        {count === 0 ? "Por confirmar" : `${count} beca${count === 1 ? "" : "s"}`}
                      </span>
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link href={`/becas?nacionalidad=${country.code}`} className={`${OPTION} h-[52px] border-b-0! text-lg`}>
                  Aún no lo sé
                  <span className="text-base text-ink-muted group-hover:text-ink">Ver todas</span>
                </Link>
              </li>
            </ul>
          </Step>
        ) : (
          <Step number={2} state="next" title="¿Qué quieres estudiar?" text="Pregrado, maestría, doctorado, investigación o un curso." />
        )}
        <Step number={3} state="next" title="Mira tus becas" text="Solo las que aceptan tu nacionalidad, y primero las que cierran antes." />
        <Step number={4} state="next" title="Prepara y postula" text="Qué documentos pedir, cómo escribir la carta y el enlace oficial." />
      </ol>

      <form
        action="/becas"
        role="search"
        className={`mt-9 border-t border-paper/25 pt-5 lg:col-end-5 lg:row-start-2 lg:mt-[330px] lg:self-end ${
          current === 1 ? "lg:col-start-2 lg:flex lg:items-center lg:gap-6" : "lg:col-start-3"
        }`}
      >
        <label htmlFor="home-q" className="block shrink-0 font-semibold">
          ¿Ya sabes cuál buscas?
        </label>
        <div className={`mt-2 flex grow ${current === 1 ? "lg:mt-0" : ""}`}>
          <input
            id="home-q"
            name="q"
            type="search"
            placeholder="Universidad, programa o país"
            className="w-full min-w-0 border border-paper/50 bg-transparent px-4 py-3 text-base text-paper placeholder:text-paper/80"
          />
          <button type="submit" className="border border-l-0 border-paper/50 px-4 font-semibold text-sun transition-colors hover:bg-sun hover:text-navy-deep">
            Buscar
          </button>
        </div>
      </form>
    </div>
  );
}

/** Keeps the chosen country in the address, so Back returns to the previous stop. */
export function RouteFinder({ counts }: { counts: LevelCounts }) {
  const code = useSearchParams().get("de") ?? undefined;
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const heading = document.getElementById(code ? "paso-2" : "paso-1");
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: "nearest" });
  }, [code]);

  function choose(event: MouseEvent, next?: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    moved.current = true;
    window.history.pushState(null, "", next ? `/?de=${next}` : "/");
  }

  return <RouteSteps counts={counts} code={code} onCountry={choose} />;
}
