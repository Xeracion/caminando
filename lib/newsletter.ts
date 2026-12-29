import { SITE_URL } from "./site";

/**
 * The newsletter runs on Kit (kit.com) and needs KIT_API_KEY: without it the site
 * hides the form. It is sent from hola@caminando.lat. The Kit form
 * "Newsletter caminando.lat" must keep its confirmation email on and
 * auto-confirm off: people join as "inactive" and only receive the newsletter
 * once they click it. That link brings them to /suscripcion-confirmada.
 *
 * That confirmation email is also the one that carries someone's grants: it greets
 * them by name and reads the custom fields below, which must exist in Kit first.
 *
 * With RESEND_API_KEY, lib/welcome-email.ts asks for the confirmation instead and
 * all this is only the way out when that fails.
 */
const apiKey = process.env.KIT_API_KEY;
const FORM_ID = 10390202;

export const isNewsletterEnabled = Boolean(apiKey);

/** What the emails can say about each person. The keys are custom fields in Kit; more than ten would be saved late. */
export interface SubscriberProfile {
  name: string;
  /** "Colombia · Maestría · Salud" */
  description: string;
  /** Of /mis-becas, which always shows the grants current that day. */
  query: string;
  /** One line per grant, five at most. */
  grants: string[];
}

function toKitFields({ description, query, grants }: SubscriberProfile): Record<string, string> {
  return {
    perfil: description,
    mis_becas: `${SITE_URL}/mis-becas?${query}`,
    // Empty ones clear whatever an earlier profile left.
    ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`beca_${i + 1}`, grants[i] ?? ""])),
  };
}

async function send(method: "POST" | "PUT", path: string, body: Record<string, unknown>): Promise<Response> {
  const response = await fetch(`https://api.kit.com/v4/${path}`, {
    method,
    headers: { "Content-Type": "application/json", "X-Kit-Api-Key": apiKey ?? "" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) console.error(`Kit answered ${response.status} to ${path}`);
  return response;
}

export async function subscribe(email: string, profile?: SubscriberProfile): Promise<boolean> {
  if (!isNewsletterEnabled) return false;
  try {
    // Kit only accepts existing subscribers in a form, and adding an inactive
    // one is what sends the confirmation email.
    const created = await send("POST", "subscribers", { email_address: email, state: "inactive" });
    if (!created.ok) return false;
    // Kit answers 201 only to an address it didn't have. This form doesn't prove whose address it is, so it
    // never rewrites the name or the grants of one already there, confirmed or pending. Goes before the
    // form, whose email reads them.
    if (profile && created.status === 201) {
      const { subscriber } = (await created.json()) as { subscriber: { id: number } };
      const saved = await send("PUT", `subscribers/${subscriber.id}`, {
        email_address: email,
        first_name: profile.name,
        fields: toKitFields(profile),
      });
      if (!saved.ok) return false;
    }
    return (await send("POST", `forms/${FORM_ID}/subscribers`, { email_address: email })).ok;
  } catch {
    return false;
  }
}

/** For someone who clicked the link in our own email, so the mailbox is theirs and what they wrote can be saved. */
export async function confirmSubscriber(email: string, profile?: SubscriberProfile): Promise<boolean> {
  if (!isNewsletterEnabled) return false;
  try {
    const response = await send("POST", "subscribers", {
      email_address: email,
      state: "active",
      ...(profile ? { first_name: profile.name } : {}),
    });
    if (!response.ok) return false;
    const { subscriber } = (await response.json()) as { subscriber: { id: number; state: string } };
    if (profile) {
      const saved = await send("PUT", `subscribers/${subscriber.id}`, {
        email_address: email,
        first_name: profile.name,
        fields: toKitFields(profile),
      });
      if (!saved.ok) return false;
    }
    // Kit doesn't let us activate someone it already had as pending or unsubscribed: its own email has to.
    if (subscriber.state !== "active") return (await send("POST", `forms/${FORM_ID}/subscribers`, { email_address: email })).ok;
    return true;
  } catch {
    return false;
  }
}
