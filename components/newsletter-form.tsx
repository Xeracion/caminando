"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm({ filters = "" }: { filters?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setState("sending");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, filters }),
    }).catch(() => null);
    setState(response?.ok ? "done" : "error");
  }

  if (state === "done") {
    return (
      <p role="status" className="mt-8 font-semibold">
        Listo, tu correo quedó registrado.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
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
      {state === "error" ? (
        <p role="alert" className="text-sm text-urgent-text sm:self-center">
          No pudimos registrarte. Inténtalo de nuevo.
        </p>
      ) : null}
    </form>
  );
}
