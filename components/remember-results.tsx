"use client";

import { useEffect } from "react";
import { rememberResults } from "@/lib/last-results";

/** Lets the page of a grant lead back to this list. */
export function RememberResults({ address }: { address: string }) {
  useEffect(() => rememberResults(address), [address]);
  return null;
}
