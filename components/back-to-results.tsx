"use client";

import Link from "next/link";
import { useLastResults } from "@/lib/last-results";

/** Back to the list as the reader left it, on the row they opened; or to the whole list when they came from elsewhere. */
export function BackToResults({ slug, fallbackHref, fallbackLabel }: { slug: string; fallbackHref: string; fallbackLabel: string }) {
  const last = useLastResults();
  return (
    <Link href={last ? `${last}#${slug}` : fallbackHref} className="inline-block py-1 font-semibold text-paper underline-offset-4 hover:underline">
      <span aria-hidden="true">← </span>
      {last ? "Volver a tus resultados" : fallbackLabel}
    </Link>
  );
}
