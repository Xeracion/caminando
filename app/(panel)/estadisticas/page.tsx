import type { ReactNode } from "react";
import Link from "next/link";
import { LoginForm } from "@/components/stats/login-form";
import { VisitsChart } from "@/components/stats/visits-chart";
import { Wordmark } from "@/components/wordmark";
import { getReport, PERIODS, type Figure, type Row } from "@/lib/stats/report";
import { hasSession, isPanelReady } from "@/lib/stats/session";
import { isStatsEnabled } from "@/lib/stats/store";
import { logout } from "./actions";

const format = (n: number) => n.toLocaleString("es-ES", { useGrouping: "always" });

function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-page items-center justify-between gap-6 px-6 py-3 lg:h-19">
        <Link href="/">
          <Wordmark className="text-lg" />
        </Link>
        {children}
      </div>
    </header>
  );
}

function Gate({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="on-navy bg-navy text-paper">
        <div className="mx-auto max-w-page px-6 py-20">
          <h1 className="text-4xl font-medium sm:text-5xl">Estadísticas</h1>
          {children}
        </div>
      </main>
    </>
  );
}

function Change({ figure: { value, previous }, days }: { figure: Figure; days: number }) {
  if (!previous) return null;
  const percent = Math.round(((value - previous) / previous) * 100);
  return (
    <p className="mt-1 text-paper/80">
      {percent === 0 ? "Igual que" : `${format(Math.abs(percent))} % ${percent > 0 ? "más" : "menos"} que`} en los {days} días
      anteriores
    </p>
  );
}

function BarList({ title, note, rows, limit = 8 }: { title: string; note?: string; rows: Row[]; limit?: number }) {
  const max = rows.reduce((most, r) => Math.max(most, r.value), 1);
  const item = (row: Row) => (
    <li key={row.label} className="py-2">
      <div className="flex items-baseline justify-between gap-4">
        <span className="min-w-0 break-words first-letter:uppercase">{row.label}</span>
        <span className="font-data font-semibold">{format(row.value)}</span>
      </div>
      <div className="mt-1.5 h-1.5 rounded-r bg-navy-light" style={{ width: `${(row.value / max) * 100}%`, minWidth: "3px" }} />
    </li>
  );
  return (
    <section>
      <h3 className="text-2xl font-medium">{title}</h3>
      {note ? <p className="mt-1 text-sm text-ink-muted">{note}</p> : null}
      {rows.length === 0 ? <p className="mt-3 text-ink-muted">Sin datos en este periodo.</p> : null}
      <ul className="mt-3">{rows.slice(0, limit).map(item)}</ul>
      {rows.length > limit ? (
        <details>
          <summary className="cursor-pointer py-2 font-semibold text-navy-light">Ver los otros {rows.length - limit}</summary>
          <ul>{rows.slice(limit).map(item)}</ul>
        </details>
      ) : null}
    </section>
  );
}

function Block({ title, dek, children }: { title: string; dek?: string; children: ReactNode }) {
  return (
    <section className="mt-16 border-t border-line pt-10">
      <h2 className="text-3xl font-medium sm:text-4xl">{title}</h2>
      {dek ? <p className="mt-2 max-w-2xl text-ink-muted">{dek}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}

const GRANTS_SHOWN = 20;

export default async function StatsPage({ searchParams }: { searchParams: Promise<{ periodo?: string | string[] }> }) {
  const { periodo } = await searchParams;
  if (!isStatsEnabled || !isPanelReady) {
    return (
      <Gate>
        <p className="mt-4 max-w-xl text-lg">
          El panel todavía no está activado. Falta conectar la base de datos o poner la contraseña en Vercel.
        </p>
      </Gate>
    );
  }
  if (!(await hasSession())) {
    return (
      <Gate>
        <LoginForm />
      </Gate>
    );
  }

  const period = PERIODS.find((p) => p.id === periodo) ?? PERIODS[1];
  const report = await getReport(period.days);

  return (
    <>
      <Header>
        <form action={logout}>
          <button type="submit" className="cursor-pointer py-1.5 font-semibold text-navy-light underline-offset-4 hover:underline">
            Salir
          </button>
        </form>
      </Header>
      <main>
        <div className="on-navy bg-navy text-paper">
          <div className="mx-auto max-w-page px-6 pb-12 pt-10">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
              <h1 className="text-4xl font-medium sm:text-5xl">Estadísticas</h1>
              <nav aria-label="Periodo" className="flex gap-5">
                {PERIODS.map((p) => (
                  <Link
                    key={p.id}
                    href={`/estadisticas?periodo=${p.id}`}
                    aria-current={p === period ? "page" : undefined}
                    className="border-b-2 border-transparent py-1.5 hover:border-paper/50 aria-[current]:border-sun aria-[current]:font-semibold"
                  >
                    {p.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="mt-10 grid gap-x-12 gap-y-8 border-t border-paper/25 pt-8 lg:grid-cols-[1.4fr_2fr]">
              <div>
                <p>{report.visits.label}</p>
                <p className="mt-1 text-7xl font-semibold leading-none text-sun">{format(report.visits.value)}</p>
                <Change figure={report.visits} days={period.days} />
              </div>
              <dl className="grid content-end gap-6 sm:grid-cols-3">
                {report.figures.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>
                      <span className="mt-1 block text-4xl font-semibold leading-none">{format(f.value)}</span>
                      <Change figure={f} days={period.days} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-page px-6 pb-24 pt-12">
          {report.isEmpty ? (
            <p className="max-w-xl text-lg">
              Todavía no hay visitas en este periodo. Las tuyas no se cuentan mientras tengas abierta la sesión de este panel.
            </p>
          ) : (
            <>
              <h2 className="mb-6 text-3xl font-medium sm:text-4xl">Visitas {period.days > 90 ? "por mes" : "por día"}</h2>
              <VisitsChart rows={report.timeline} />
              <details className="mt-4">
                <summary className="cursor-pointer py-1 font-semibold text-navy-light">Ver las cifras en una tabla</summary>
                <table className="mt-2 font-data">
                  <thead>
                    <tr className="text-left text-sm text-ink-muted">
                      <th className="py-1.5 pr-10 font-normal">{period.days > 90 ? "Mes" : "Día"}</th>
                      <th className="py-1.5 text-right font-normal">Visitas</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.timeline.map((row) => (
                      <tr key={row.label} className="border-t border-line">
                        <td className="py-1.5 pr-10">{row.label}</td>
                        <td className="py-1.5 text-right">{format(row.value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </details>

              <Block title="Qué becas interesan">
                {report.grants.length === 0 ? (
                  <p className="text-ink-muted">Nadie ha abierto una ficha en este periodo.</p>
                ) : (
                  <table className="w-full">
                    <thead>
                      <tr className="text-sm text-ink-muted">
                        <th className="pb-2 text-left font-normal">Beca</th>
                        <th className="pb-2 pl-3 text-right font-normal sm:w-32">Vistas</th>
                        <th className="pb-2 pl-3 text-right font-normal sm:w-32">Guardada</th>
                        <th className="pb-2 pl-3 text-right font-normal sm:w-32">Web oficial</th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.grants.slice(0, GRANTS_SHOWN).map((g) => (
                        <tr key={g.slug} className="border-t border-line align-baseline">
                          <td className="py-3">
                            <Link href={`/oportunidades/${g.slug}`} className="underline-offset-4 hover:text-navy-light hover:underline">
                              {g.title}
                            </Link>
                          </td>
                          <td className="py-3 pl-3 text-right font-data font-semibold">{format(g.views)}</td>
                          <td className="py-3 pl-3 text-right font-data">{format(g.saved)}</td>
                          <td className="py-3 pl-3 text-right font-data">{format(g.official)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </Block>

              <Block title="Qué buscan" dek="Lo que eligen en la portada y en los filtros. Cada opción cuenta una vez por visita.">
                <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
                  <BarList title="Nacionalidad" rows={report.nationalities} />
                  <BarList title="Nivel de estudios" rows={report.levels} />
                  <BarList title="Destino" rows={report.destinations} />
                  <BarList title="Área de estudio" rows={report.areas} />
                  <BarList title="Financiación" rows={report.funding} />
                </div>
              </Block>

              <Block title="Quién llega y desde dónde">
                <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
                  <BarList title="País desde el que entran" rows={report.countries} />
                  <BarList title="Cómo llegan" rows={report.sources} />
                  <BarList title="Dispositivo" rows={report.devices} />
                  <BarList title="Páginas más vistas" rows={report.pages} />
                </div>
              </Block>

              <p className="mt-16 max-w-2xl border-t border-line pt-6 text-sm text-ink-muted">
                Una visita es cada llegada a la web desde fuera, así que una misma persona puede sumar varias. No equivale a
                personas distintas: para saberlo habría que identificarlas. Los días van por la hora de Madrid y hoy cuenta hasta
                ahora.
              </p>
            </>
          )}
        </div>
      </main>
    </>
  );
}
