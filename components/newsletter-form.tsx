"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { announceSubscription } from "@/lib/subscription";

export function NewsletterForm({ className = "mt-8" }: { className?: string }) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "done" | "active" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState("sending");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: data.get("email"), website: data.get("website") }),
    }).catch(() => null);
    const answer = response?.ok ? ((await response.json().catch(() => ({}))) as { active?: boolean }) : null;
    setState(!answer ? "error" : answer.active ? "active" : "done");
    if (answer?.active) announceSubscription();
  }

  if (state === "active") {
    return (
      <p role="status" className={`${className} max-w-lg text-lg font-semibold`}>
        Ya estabas en la lista, caminante. Las becas de ventanilla quedan abiertas en este dispositivo.
      </p>
    );
  }

  if (state === "done") {
    return (
      <p role="status" className={`${className} max-w-lg text-lg font-semibold`}>
        Falta un paso: abre el correo que te acabo de enviar y confirma tu suscripción. Si no lo ves, mira en spam.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`${className} max-w-lg`}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Correo electrónico
        </label>
        <input
          id={id}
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
          No he podido registrarte. Inténtalo de nuevo.
        </p>
      ) : null}
      <p className="mt-4 text-sm text-ink-muted">
        Soy Pam Guerrero. Usaré tu correo para enviarte becas, consejos y novedades de mis webinars, cursos y productos, a
        través de Kit. Puedes darte de baja o pedirme que borre tus datos cuando quieras. Si tienes menos de 14 años, pide
        permiso a tu madre, padre o tutor. Más detalles en la{" "}
        <Link href="/privacidad" className="text-navy-light underline underline-offset-4">
          política de privacidad
        </Link>
        .
      </p>
    </form>
  );
}
