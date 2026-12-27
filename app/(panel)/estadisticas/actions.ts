"use server";

import { redirect } from "next/navigation";
import { closeSession, openSession } from "@/lib/stats/session";

const ERRORS = {
  wrong: "Esa no es la contraseña.",
  wait: "Demasiados intentos. Prueba de nuevo en diez minutos.",
};

export async function login(_previous: string | undefined, form: FormData): Promise<string | undefined> {
  let result: Awaited<ReturnType<typeof openSession>>;
  try {
    result = await openSession(String(form.get("password") ?? ""));
  } catch (error) {
    console.error("Panel login failed:", error);
    return "No se ha podido comprobar la contraseña. Inténtalo de nuevo en un momento.";
  }
  if (result !== "ok") return ERRORS[result];
  redirect("/estadisticas");
}

export async function logout() {
  await closeSession();
  redirect("/estadisticas");
}
