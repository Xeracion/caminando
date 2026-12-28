"use client";

import { useEffect } from "react";
import { announceSubscription } from "@/lib/subscription";

/** Placed where the confirmation email leads: from then on this browser opens the reserved grants. */
export function RememberSubscription() {
  useEffect(() => {
    fetch("/api/suscripcion", { method: "POST" })
      .then(announceSubscription)
      .catch(() => {});
  }, []);
  return null;
}
