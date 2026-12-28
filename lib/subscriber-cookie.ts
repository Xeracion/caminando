export const SUBSCRIBER_COOKIE = "caminante";

/**
 * Says only that this browser confirmed a subscription, with nothing about whom, so it isn't signed or hidden:
 * the page reads it to know what to show. Set by the server because Safari forgets the ones set by a script in a week.
 */
export const subscriberCookie = `${SUBSCRIBER_COOKIE}=si; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
