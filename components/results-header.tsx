import Link from "next/link";
import { nationalityPlural } from "@/lib/nationalities";
import { describeProfile, parseProfile, profileQuery } from "@/lib/recommend";
import type { Filters } from "@/lib/search";
import type { StudyLevel } from "@/lib/types";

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

/** Top of the directory. Always offers the short way: only the grants that fit the reader. */
export function ResultsHeader({ filters, total }: { filters: Filters; total: number }) {
  const profile = parseProfile(filters);
  return (
    <header className="on-navy bg-navy text-paper">
      <div className="mx-auto max-w-page px-6 pb-7 pt-7 lg:pb-11 lg:pt-12">
        {profile ? <p className="text-paper/85">{describeProfile(profile)}</p> : null}
        <h1 className="mt-1 max-w-[44rem] text-4xl font-medium leading-[1.04] tracking-[-0.02em] lg:text-[3.9rem]">
          {headline(filters, total)}
        </h1>
        <p className="mt-4 text-lg">
          ¿Son muchas?{" "}
          <Link
            href={profile ? `/mis-becas?${profileQuery(profile)}` : "/"}
            className="inline-block py-1 font-semibold text-sun underline underline-offset-4"
          >
            Ver solo las que van conmigo
          </Link>
        </p>
      </div>
    </header>
  );
}
