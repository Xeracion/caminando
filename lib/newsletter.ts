/**
 * The newsletter runs on Kit (kit.com) and needs KIT_API_KEY. The Kit form
 * "Newsletter caminando.lat" must keep its confirmation email on and
 * auto-confirm off: people join as "inactive" and only receive the newsletter
 * once they click it. That link brings them to /suscripcion-confirmada.
 */
const apiKey = process.env.KIT_API_KEY;
const FORM_ID = 10390202;

/** Turn on once Kit sends from the address Pam chooses. Vercel previews show the form anyway, to test it. */
const IS_OPEN: boolean = false;

export const isNewsletterEnabled = Boolean(apiKey) && (IS_OPEN || process.env.VERCEL_ENV === "preview");

async function post(path: string, body: Record<string, string>): Promise<boolean> {
  const response = await fetch(`https://api.kit.com/v4/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Kit-Api-Key": apiKey ?? "" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) console.error(`Kit answered ${response.status} to ${path}`);
  return response.ok;
}

export async function subscribe(email: string): Promise<boolean> {
  if (!isNewsletterEnabled) return false;
  try {
    // Kit only accepts existing subscribers in a form, and adding an inactive
    // one is what sends the confirmation email.
    return (
      (await post("subscribers", { email_address: email, state: "inactive" })) &&
      (await post(`forms/${FORM_ID}/subscribers`, { email_address: email }))
    );
  } catch {
    return false;
  }
}
