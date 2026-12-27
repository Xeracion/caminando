"use client";

import { useActionState } from "react";
import { login } from "@/app/(panel)/estadisticas/actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="mt-8 max-w-sm">
      <label htmlFor="password" className="font-semibold">
        Contraseña
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        aria-describedby={error ? "password-error" : undefined}
        aria-invalid={error ? true : undefined}
        className="mt-2 w-full border border-paper/50 bg-transparent px-4 py-3 text-base text-paper"
      />
      {error ? (
        <p id="password-error" role="alert" className="mt-2 text-sun">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="mt-5 w-full cursor-pointer bg-sun px-6 py-3.5 font-semibold text-navy-deep transition-colors hover:bg-sun-deep disabled:opacity-60"
      >
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
