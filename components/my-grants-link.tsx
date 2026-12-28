"use client";

import Link from "next/link";
import { useMyGrants } from "@/lib/last-results";

/** On the page that opens after confirming: back to the grants they asked for, kept in this browser. */
export function MyGrantsLink() {
  const address = useMyGrants();
  if (!address?.startsWith("/mis-becas?")) return null;
  return (
    <p className="mb-14">
      <Link href={address} className="inline-block rounded-xl bg-sun px-7 py-4 text-lg font-bold text-navy-deep hover:bg-sun-deep">
        Volver a mis becas
      </Link>
    </p>
  );
}
