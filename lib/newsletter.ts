import { isLegalPublished } from "./legal";

/**
 * The newsletter runs on Kit (kit.com). It stays off, and the form hidden,
 * until KIT_API_KEY and KIT_FORM_ID are set and the legal pages are published.
 * The Kit form must have its confirmation email turned on: people join as
 * "inactive" and only start receiving the newsletter once they click it.
 */
const apiKey = process.env.KIT_API_KEY;
const formId = process.env.KIT_FORM_ID;

export const isNewsletterEnabled = Boolean(apiKey && formId && isLegalPublished);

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
      (await post(`forms/${formId}/subscribers`, { email_address: email }))
    );
  } catch {
    return false;
  }
}
