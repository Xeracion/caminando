"use client";

import { toggleSaved, useSaved } from "@/lib/saved";
import { track } from "@/lib/stats/track";

export function SaveButton({ slug, title, className = "" }: { slug: string; title: string; className?: string }) {
  const saved = useSaved().includes(slug);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Guardar: ${title}`}
      onClick={() => {
        if (!saved) track({ type: "guardada", slug });
        toggleSaved(slug);
      }}
      className={`inline-flex cursor-pointer items-center gap-2 font-semibold text-navy-light underline-offset-4 hover:underline ${className}`}
    >
      <svg width="12" height="16" viewBox="0 0 12 16" fill={saved ? "currentColor" : "none"} aria-hidden="true">
        <path d="M1 1h10v13.5l-5-4-5 4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      {saved ? "Guardada" : "Guardar"}
    </button>
  );
}
