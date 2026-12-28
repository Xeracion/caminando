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

/** "active" when the address had already confirmed; "pending" when the confirmation email is on its way. */
export async function subscribe(email: string, profile?: SubscriberProfile): Promise<"active" | "pending" | "failed"> {
  if (!isNewsletterEnabled) return "failed";
  try {
    // Kit only accepts existing subscribers in a form, and adding an inactive
    // one is what sends the confirmation email.
    const created = await send("POST", "subscribers", {
      email_address: email,
      state: "inactive",
      ...(profile ? { first_name: profile.name } : {}),
    });
    if (!created.ok) return "failed";
    // Kit leaves the state of someone already on the list as it was.
    const { subscriber } = (await created.json()) as { subscriber?: { id?: number; state?: string } };
    if (profile) {
      // Before the form, whose email reads them. Apart from the creation, which may skip them for someone already there.
      const saved = await send("PUT", `subscribers/${subscriber?.id}`, {
        email_address: email,
        first_name: profile.name,
        fields: toKitFields(profile),
      });
      if (!saved.ok) return "failed";
    }
    if (subscriber?.state === "active") return "active";
    const added = await send("POST", `forms/${FORM_ID}/subscribers`, { email_address: email });
    return added.ok ? "pending" : "failed";
  } catch {
    return "failed";
  }
}
