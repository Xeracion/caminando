"use client";

import type { ReactNode } from "react";
import { useIsSubscriber } from "@/lib/subscription";

/** In the lists: what the grant pays is blurred until the reader subscribes. The blurred words are filler. */
export function ReservedLine({ children }: { children: ReactNode }) {
  const subscribed = useIsSubscriber();
  return (
    <>
      {subscribed ? (
        children
      ) : (
        <p aria-hidden="true" className="mt-1.5 select-none blur-[5px]">
          Reservado para quienes están en la lista
        </p>
      )}
      <p className="mt-1.5 text-sm font-semibold text-navy-light">
        Beca de ventanilla{subscribed ? ", abierta para ti" : ": suscríbete para verla entera"}
      </p>
    </>
  );
}
