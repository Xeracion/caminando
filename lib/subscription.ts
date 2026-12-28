"use client";

import { useSyncExternalStore } from "react";
import { SUBSCRIBER_COOKIE } from "./subscriber-cookie";

const EVENT = "caminando:suscripcion";

const read = () => document.cookie.split("; ").some((c) => c.startsWith(`${SUBSCRIBER_COOKIE}=`));

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

/** What to show, not proof: the server checks the cookie before it sends any detail. */
export function useIsSubscriber(): boolean {
  return useSyncExternalStore(subscribe, read, () => false);
}

/** Call it when the server has just set the cookie, so the page opens what was closed. */
export function announceSubscription() {
  window.dispatchEvent(new Event(EVENT));
}
