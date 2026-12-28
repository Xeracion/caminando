"use client";

import { useEffect } from "react";
import { announceSubscription } from "@/lib/subscription";

/** Placed where the links in Pam's emails lead: from then on this browser opens the reserved grants. */
export function RememberSubscription() {
  useEffect(() => {
    const clave = new URLSearchParams(window.location.search).get("clave");
    if (!clave) return;
    fetch("/api/suscripcion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clave }),
    })
      .then((response) => {
        if (!response.ok) return;
        // Out of the address, so that sharing the page doesn't share the key.
        window.history.replaceState(null, "", window.location.pathname);
        announceSubscription();
      })
      .catch(() => {});
  }, []);
  return null;
}
