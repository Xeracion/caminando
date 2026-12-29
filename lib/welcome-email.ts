import "server-only";
import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes } from "node:crypto";
import { formatShortDate } from "./dates";
import { getLifecycle } from "./lifecycle";
import { parseProfile, profileQuery, type Profile, type Recommendation } from "./recommend";
import { SITE_URL } from "./site";
import { profilePass } from "./subscriber-access";

/**
 * The message that asks people to confirm, sent through Resend (resend.com) from hola@caminando.lat.
 * It needs RESEND_API_KEY: without it, or when Resend fails or runs out of its 100 messages a day,
 * Kit sends its own confirmation email instead.
 *
 * Nothing about the person is stored until they click: the link itself carries what they
 * wrote, encrypted, and app/confirmar turns it into a subscriber.
 */
const apiKey = process.env.RESEND_API_KEY;
export const sendsWelcomeEmail = Boolean(apiKey && process.env.KIT_API_KEY);

const FROM = "Caminando.lat <hola@caminando.lat>";
const LINK_DAYS = 30;
const SHOWN = 3;

export interface Signup {
  email: string;
  name?: string;
  profile?: Profile;
}

const key = () => createHmac("sha256", process.env.KIT_API_KEY ?? "").update("correo-de-alta").digest();

export function sealSignup({ email, name, profile }: Signup, now = Date.now()): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const text = JSON.stringify({ email, name, profile, expires: now + LINK_DAYS * 86_400_000 });
  const sealed = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), sealed]).toString("base64url");
}

/** Null unless this server wrote it and it is still in date. */
export function openSignup(token: string | null, now = Date.now()): Signup | null {
  if (!process.env.KIT_API_KEY || !token || token.length > 2000) return null;
  try {
    const data = Buffer.from(token, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", key(), data.subarray(0, 12), { authTagLength: 16 });
    decipher.setAuthTag(data.subarray(12, 28));
    const { expires, email, name, profile } = JSON.parse(
      Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]).toString("utf8"),
    );
    return expires > now ? { email, name, profile: profile && parseProfile(profile) } : null;
  } catch {
    return null;
  }
}

const escape = (text: string) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

const SANS = "font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const SERIF = "font-family:Georgia,'Times New Roman',serif";

function deadline({ opportunity: o }: Recommendation): string {
  const { status } = getLifecycle(o);
  if (status === "proxima") return o.openingDate ? `Abre el ${formatShortDate(o.openingDate)}` : "Aún no abre";
  if (o.closingDate) return `Hasta el ${formatShortDate(o.closingDate)}`;
  return status === "abierta" ? "Abierta" : "Consulta el plazo";
}

function card(r: Recommendation, link: string): string {
  const { countrySlug, title, funding } = r.opportunity;
  const flag = `<td width="48" valign="middle" style="padding:16px 0 16px 16px"><img src="${SITE_URL}/images/correo/banderas/${countrySlug}.png" width="48" height="36" alt="" style="display:block;border-radius:5px"></td>`;
  const full = funding === "completa" ? `<span style="background:#f5b93d;color:#081524;font-weight:700;font-size:13px;padding:2px 7px;border-radius:5px;white-space:nowrap">Beca completa</span>&nbsp; ` : "";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #e3decf;border-radius:16px;border-collapse:separate;margin-bottom:12px"><tr>${flag}<td valign="middle" style="padding:16px;${SANS}"><a href="${link}" style="color:#0b1830;text-decoration:none;font-weight:700;font-size:17px;line-height:1.3">${escape(title)}</a><div style="color:#566079;font-size:15px;line-height:1.5;margin-top:5px">${full}<span style="white-space:nowrap">${deadline(r)}</span></div></td></tr></table>`;
}

export function buildWelcomeEmail(signup: Signup, recommendations: Recommendation[]): { subject: string; html: string; text: string } {
  const { name, profile } = signup;
  const confirm = `${SITE_URL}/confirmar?alta=${sealSignup(signup)}`;
  const query = profile && profileQuery(profile);
  const mine = query && escape(`${SITE_URL}/mis-becas?${query}&pase=${profilePass(query)}`);
  const total = recommendations.length;
  const heading = `${name ? `${name}, ya` : "Ya"} casi eres caminante`;
  const promise = "Cada semana te envío un par de opciones.";
  const notYou = "Si no fuiste tú, ignora este mensaje y no te escribiré.";
  const seeAll = total > SHOWN ? `Ver las ${total} y cómo pedirlas` : "Ver cómo pedirlas";

  const grants =
    mine && total > 0
      ? `<tr><td style="padding:28px 20px 10px"><h2 style="margin:0 0 16px;text-align:center;font-weight:400;font-size:26px;color:#0b1830;${SERIF}">Tus becas</h2>${recommendations.slice(0, SHOWN).map((r) => card(r, mine)).join("")}<p style="margin:20px 0 22px;text-align:center;${SANS}"><a href="${mine}" style="color:#1e4570;font-weight:700;font-size:17px">${seeAll}</a></p></td></tr>`
      : "";

  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><title>${escape(heading)}</title></head>
<body style="margin:0;padding:0;background:#f3efe3">
<div style="display:none;max-height:0;overflow:hidden">Confirma tu correo y sigo buscando becas por ti.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3efe3"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fbf9f4;border-radius:22px;overflow:hidden">
<tr><td align="center" style="background:#0f2a4a;padding:28px 24px 34px">
<a href="${SITE_URL}" style="text-decoration:none;font-weight:900;font-size:24px;letter-spacing:-0.5px;color:#ffffff;${SANS}">Caminando<span style="color:#f5b93d">.lat</span></a>
<h1 style="margin:26px 0 24px;font-weight:400;font-size:36px;line-height:1.15;color:#ffffff;${SERIF}">${escape(heading)}</h1>
<a href="${confirm}" style="display:inline-block;background:#f5b93d;color:#081524;text-decoration:none;font-weight:700;font-size:18px;padding:16px 34px;border-radius:12px;${SANS}">Confirmar mi correo</a>
</td></tr>
${grants}
<tr><td style="background:#f5b93d;padding:20px 24px"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td width="72" valign="middle"><img src="${SITE_URL}/images/correo/pam.jpg" width="72" height="72" alt="Pam Guerrero" style="display:block;border-radius:36px"></td>
<td valign="middle" style="padding-left:18px;color:#081524;font-size:18px;line-height:1.4;${SANS}"><strong>Yo busco las becas por ti.</strong><br>${promise} Pam</td>
</tr></table></td></tr>
</table>
<p style="margin:16px 0 0;color:#566079;font-size:13px;${SANS}">${notYou}</p>
</td></tr></table>
</body></html>`;

  const text = [
    heading,
    `Confirma tu correo: ${confirm}`,
    ...(mine && total > 0
      ? [`Tus becas:\n${recommendations.slice(0, SHOWN).map((r) => `- ${r.opportunity.title} (${deadline(r)})`).join("\n")}`, `${seeAll}: ${SITE_URL}/mis-becas?${query}&pase=${profilePass(query!)}`]
      : []),
    `Yo busco las becas por ti. ${promise} Pam`,
    notYou,
  ].join("\n\n");

  return { subject: `${name ? `${name}, confirma` : "Confirma"} tu correo${total > 0 ? ": tus becas te esperan" : ""}`, html, text };
}

export async function sendWelcomeEmail(signup: Signup, recommendations: Recommendation[]): Promise<boolean> {
  if (!sendsWelcomeEmail) return false;
  // One message an hour to each address at most, so nobody can fill someone else's mailbox from here.
  const hour = Math.floor(Date.now() / 3_600_000);
  const idempotencyKey = createHash("sha256").update(`${signup.email.toLowerCase()}:${hour}`).digest("hex");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
      body: JSON.stringify({ from: FROM, to: [signup.email], ...buildWelcomeEmail(signup, recommendations) }),
      signal: AbortSignal.timeout(8000),
    });
    // 409: this address already got its message within the hour.
    if (response.ok || response.status === 409) return true;
    console.error(`Resend answered ${response.status}`);
  } catch {
    console.error("Resend did not answer");
  }
  return false;
}
