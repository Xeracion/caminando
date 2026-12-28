"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export function NewsletterForm({ className = "mt-8" }: { className?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState("sending");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: data.get("email"), website: data.get("website") }),
    }).catch(() => null);
    setState(response?.ok ? "done" : "error");
  }

  if (state === "done") {
    return (
      <p role="status" className={`${className} max-w-lg text-lg font-semibold`}>
        Falta un paso: abre el correo que te enviamos y confirma tu suscripción. Si no lo ves, mira en spam.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`${className} max-w-lg`}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Correo electrónico
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="tucorreo@ejemplo.com"
          className="w-full border border-line-strong bg-paper px-4 py-3.5 text-base placeholder:text-ink-muted"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="shrink-0 bg-sun px-7 py-3.5 font-semibold text-navy-deep transition-colors hover:bg-sun-deep disabled:opacity-70"
        >
          {state === "sending" ? "Enviando…" : "Suscribirme"}
        </button>
      </div>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state === "error" ? (
        <p role="alert" className="mt-3 text-sm text-urgent-text">
          No pudimos registrarte. Inténtalo de nuevo.
        </p>
      ) : null}
      <p className="mt-4 text-sm text-ink-muted">
        Usaremos tu correo solo para enviarte el boletín, a través de Kit. Puedes darte de baja en cada envío. Más
        detalles en la{" "}
        <Link href="/privacidad" className="text-navy-light underline underline-offset-4">
          política de privacidad
        </Link>
        .
      </p>
    </form>
  );
}
