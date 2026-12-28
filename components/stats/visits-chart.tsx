"use client";

import { useState, type KeyboardEvent } from "react";
import type { Row } from "@/lib/stats/report";

const format = (n: number) => n.toLocaleString("es-ES", { useGrouping: "always" });

/** Smallest round number at or above `n` that also halves cleanly for the middle gridline. */
function roundUp(n: number): number {
  if (n <= 4) return 4;
  const unit = 10 ** Math.floor(Math.log10(n));
  return [1, 2, 4, 6, 8, 10].map((m) => m * unit).find((m) => m >= n) ?? 10 * unit;
}

export function VisitsChart({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState<number>();
  const max = roundUp(rows.reduce((most, r) => Math.max(most, r.value), 0));
  const last = rows.length - 1;
  const labelled = [0, Math.round(last / 2), last];
  const current = active === undefined ? undefined : rows[active];

  function onKeyDown(event: KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setActive((i) => Math.min(last, Math.max(0, (i ?? last + 1) + step)));
  }

  return (
    <div className="font-data">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
        <div className="flex h-56 flex-col justify-between text-right text-sm leading-none text-ink-muted" aria-hidden="true">
          {[max, max / 2, 0].map((tick) => (
            <span key={tick} className="-my-[0.5em]">
              {format(tick)}
            </span>
          ))}
        </div>
        <div
          role="group"
          tabIndex={0}
          aria-label="Gráfico de visitas. Usa las flechas izquierda y derecha para recorrerlo."
          onKeyDown={onKeyDown}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) setActive((i) => i ?? last);
          }}
          onBlur={() => setActive(undefined)}
          onPointerLeave={() => setActive(undefined)}
          className="relative flex h-56 items-end border-b border-line-strong"
        >
          <span className="absolute inset-x-0 top-0 border-t border-line" />
          <span className="absolute inset-x-0 top-1/2 border-t border-line" />
          {rows.map((row, i) => (
            <div
              key={row.label}
              onPointerEnter={() => setActive(i)}
              onPointerDown={() => setActive(i)}
              className="relative flex h-full min-w-0 flex-1 items-end justify-center px-px"
            >
              <span
                className={`w-full max-w-6 rounded-t ${active === i ? "bg-sun-deep" : "bg-navy-light"}`}
                style={{ height: `${(row.value / max) * 100}%` }}
              />
            </div>
          ))}
          {current && active !== undefined ? (
            <p
              className="pointer-events-none absolute -top-3 z-10 whitespace-nowrap bg-navy px-3 py-1.5 text-sm text-paper"
              style={
                active > last / 2
                  ? { right: `${((last - active) / rows.length) * 100}%` }
                  : { left: `${(active / rows.length) * 100}%` }
              }
            >
              <strong className="text-base">{format(current.value)}</strong> {current.label}
            </p>
          ) : null}
        </div>
        <div className="relative col-start-2 mt-2 h-5 text-sm text-ink-muted" aria-hidden="true">
          {labelled.map((i, n) => (
            <span
              key={i}
              className={`absolute ${n === 0 ? "left-0" : n === 1 ? "-translate-x-1/2" : "right-0"}`}
              style={n === 1 ? { left: `${((i + 0.5) / rows.length) * 100}%` } : undefined}
            >
              {rows[i].label}
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {current ? `${current.label}: ${format(current.value)} visitas` : ""}
      </p>
    </div>
  );
}
