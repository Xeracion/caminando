"use client";

import { useSyncExternalStore } from "react";
import { SUBSCRIBER_COOKIE } from "./subscriber-cookie";

const EVENT = "caminando:suscripcion";

const read = () => document.cookie.split("; ").includes(`${SUBSCRIBER_COOKIE}=si`);

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

/** Whether this browser belongs to someone who confirmed the subscription. */
export function useIsSubscriber(): boolean {
  return useSyncExternalStore(subscribe, read, () => false);
}

/** Call it when the server has just set the cookie, so the page opens what was closed. */
export function announceSubscription() {
  window.dispatchEvent(new Event(EVENT));
}
