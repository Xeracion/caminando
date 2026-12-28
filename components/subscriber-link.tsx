"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";

const KEY = "caminando:suscripcion";

function read(): boolean {
  try {
    return localStorage.getItem(KEY) === "si";
  } catch {
    return false;
  }
}

/** Placed where the confirmation email leads: from then on this browser goes straight to the Maleta. */
export function RememberSubscription() {
  useEffect(() => {
    try {
      localStorage.setItem(KEY, "si");
    } catch {
      // Storage blocked: the link on the page still works.
    }
  }, []);
  return null;
}

/** The way in for those who already confirmed in this browser; the form for everyone else. */
export function ForSubscribers({ children }: { children: ReactNode }) {
  const subscribed = useSyncExternalStore(
    () => () => {},
    read,
    () => false,
  );
  if (!subscribed) return children;
  return (
    <Link href="/maleta" className="inline-block bg-sun px-7 py-4 font-semibold text-navy-deep hover:bg-sun-deep">
      Abrir la Maleta para postular
    </Link>
  );
}
