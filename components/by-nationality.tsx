import Link from "next/link";
import { NATIONALITIES, nationalityPath } from "@/lib/nationalities";

export function ByNationality() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto grid max-w-page gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-4xl font-medium tracking-[-0.01em] sm:text-5xl">Becas por nacionalidad</h2>
          <p className="mt-4 max-w-sm text-lg text-ink-muted">
            Tu nacionalidad decide a qué puedes postular. Aquí está la lista de cada país.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
          {NATIONALITIES.map((n) => (
            <li key={n.code} className="border-b border-line">
              <Link
                href={nationalityPath(n.name)}
                className="block py-3 font-display text-lg hover:text-navy-light hover:underline hover:underline-offset-4 sm:text-xl"
              >
                {n.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
