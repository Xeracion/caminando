import { getOpportunities } from "@/lib/data/opportunities";
import { confirmSubscriber } from "@/lib/newsletter";
import { recommend } from "@/lib/recommend";
import { describeForKit } from "@/lib/subscriber-profile";
import { accessCookie, openGrantsCookie } from "@/lib/subscriber-access";
import { isFlooding } from "@/lib/stats/throttle";
import { openSignup } from "@/lib/welcome-email";

const page = (title: string, message: string, status: number) =>
  new Response(
    `<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${title}</title><body style="margin:0;background:#0f2a4a;color:#fbf9f4;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh"><main style="max-width:32rem;padding:2rem"><h1 style="font-family:Georgia,serif;font-weight:400;font-size:2.5rem;line-height:1.1">${title}</h1><p style="font-size:1.15rem;line-height:1.5">${message}</p><p><a href="/" style="color:#f5b93d;font-weight:700;font-size:1.15rem">Ir a Caminando.lat</a></p></main></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
  );

/** Next would answer HEAD by running GET, and some mail filters send one to every link. */
export function HEAD() {
  return new Response(null, { status: 200 });
}

/** The button of the welcome email (lib/welcome-email.ts): only here does someone join the list. */
export async function GET(request: Request) {
  if (isFlooding(request.headers, 10, "confirmar:")) return page("Espera un minuto", "Vuelve a pulsar el botón del correo dentro de un momento.", 429);
  const signup = openSignup(new URL(request.url).searchParams.get("alta"));
  if (!signup) return page("Este enlace ya no sirve", "Vuelve a dejarme tu correo en la web y te envío otro.", 400);

  const { email, name, profile } = signup;
  const chosen = profile ? recommend(await getOpportunities(), profile) : [];
  const details = profile && name ? describeForKit(name, profile, chosen) : undefined;
  if (!(await confirmSubscriber(email, details))) {
    return page("No he podido confirmarte", "Vuelve a pulsar el botón del correo dentro de unos minutos.", 502);
  }

  const headers = new Headers({ "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" });
  headers.set("Location", details ? `/mis-becas?${details.query}&bienvenida=1` : "/suscripcion-confirmada");
  headers.append("Set-Cookie", accessCookie());
  headers.append("Set-Cookie", openGrantsCookie());
  return new Response(null, { status: 303, headers });
}
