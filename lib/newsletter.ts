/**
 * Newsletter and alerts are ready but off until a provider is chosen. Set
 * NEWSLETTER_WEBHOOK_URL (Brevo, Mailchimp, Make, Zapier…) and the form
 * appears; each signup is POSTed there as { email, filters }. `filters` is a
 * directory query string such as "nacionalidad=EC&nivel=maestria", which is
 * all an alert needs to know what to send.
 */
const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;

export const isNewsletterEnabled = Boolean(webhookUrl);

export async function subscribe(email: string, filters: string): Promise<boolean> {
  if (!webhookUrl) return false;
  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, filters }),
      signal: AbortSignal.timeout(8000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
