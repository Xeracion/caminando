"use client";

import { useState } from "react";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  return (
    <button
      type="button"
      aria-label={`Copiar: ${label}`}
      onClick={() =>
        navigator.clipboard.writeText(text).then(
          () => setState("done"),
          () => setState("error"),
        )
      }
      className="bg-sun px-6 py-3.5 font-semibold text-navy-deep transition-colors hover:bg-sun-deep"
    >
      <span role="status">
        {state === "done" ? "Copiada" : state === "error" ? "Selecciona el texto y cópialo" : "Copiar plantilla"}
      </span>
    </button>
  );
}
