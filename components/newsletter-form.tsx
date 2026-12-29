"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { SignupCelebration } from "./signup-celebration";
import { rememberMyGrants } from "@/lib/last-results";
import { profileQuery, type Profile } from "@/lib/recommend";

const FIELD = "w-full rounded-xl border border-line-strong bg-paper px-4 py-3.5 text-base placeholder:text-ink-muted";

/** With a `profile` it also asks for the name, and the confirmation email carries the grants chosen for it. */
export function NewsletterForm({
  className = "mt-8",
  profile,
  sent = false,
}: {
  className?: string;
  profile?: Profile;
  /** This browser already left an email, so there is nothing to ask unless it was mistyped. */
  sent?: boolean;
}) {
  const id = useId();
  const router = useRouter();
  const [state, setState] = useState<"idle" | "again" | "sending" | "done" | "error">("idle");
  const [email, setEmail] = useState("");
  const [onlyNew, setOnlyNew] = useState(true);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState("sending");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: data.get("email"), website: data.get("website"), name: data.get("name") ?? undefined, profile }),
    }).catch(() => null);
    if (response?.ok && profile) {
      rememberMyGrants(`/mis-becas?${profileQuery(profile)}`);
      // The server has just opened them all to this browser.
      router.refresh();
    }
    const answer = (await response?.json().catch(() => null)) as { onlyNew?: boolean } | null | undefined;
    setOnlyNew(answer?.onlyNew !== false);
    setEmail(String(data.get("email") ?? "").trim());
    setState(response?.ok ? "done" : "error");
  }

  if (sent && state === "idle") {
    return (
      <div className={`${className} max-w-lg text-lg`}>
        <p className="font-semibold">Aquí las tienes todas.</p>
        <p className="mt-3">Confirma el correo que te envié y te seguiré mandando las que encajen contigo.</p>
        <button
          type="button"
          onClick={() => setState("again")}
          className="mt-3 cursor-pointer py-1 text-base font-semibold text-navy-light underline underline-offset-4"
        >
          ¿No te llegó? Escribe tu correo otra vez
        </button>
      </div>
    );
  }

  if (state === "done") {
    return (
      <div role="status" className={`${className} max-w-lg text-lg`}>
        <SignupCelebration email={email} withGrants={Boolean(profile)} onlyNew={onlyNew} />
        {profile ? (
          <>
            <p className="font-semibold">¡Listo! Ya las ves todas aquí, y van de camino a tu correo.</p>
            <p className="mt-3">Ábrelo y confirma, y te seguiré mandando las que encajen contigo. Si no lo ves, mira en spam.</p>
            <a href="#tus-becas" className="mt-5 block rounded-xl bg-sun px-7 py-3.5 text-center font-semibold text-navy-deep hover:bg-sun-deep">
              Ver mis becas
            </a>
          </>
        ) : (
          <p className="font-semibold">
            Falta un paso: abre el correo que te acabo de enviar y confirma tu suscripción. Si no lo ves, mira en spam.
            {onlyNew ? " Si ya estabas en la lista, entra con el enlace de cualquiera de mis correos." : null}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`${className} max-w-lg`}>
      <div className={`flex flex-col gap-3 ${profile ? "" : "sm:flex-row"}`}>
        {profile ? (
          <>
            <label htmlFor={`${id}-name`} className="sr-only">
              Tu nombre
            </label>
            <input
              id={`${id}-name`}
              name="name"
              required
              maxLength={30}
              autoComplete="given-name"
              placeholder="Tu nombre"
              className={FIELD}
            />
          </>
        ) : null}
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
          className={FIELD}
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="shrink-0 rounded-xl bg-sun px-7 py-3.5 font-semibold text-navy-deep transition-colors hover:bg-sun-deep disabled:opacity-70"
        >
          {state === "sending" ? "Enviando…" : profile ? "Ver y recibir mis becas" : "Suscribirme"}
        </button>
      </div>
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state === "error" ? (
        <p role="alert" className="mt-3 text-sm text-urgent-text">
          No he podido registrarte. Inténtalo de nuevo.
        </p>
      ) : null}
      <p className="mt-4 text-sm text-ink-muted">
        Soy Pam Guerrero. Usaré {profile ? "tu nombre, tu correo y lo que has elegido" : "tu correo"} para enviarte becas, consejos y novedades de mis webinars, cursos y productos, a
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
