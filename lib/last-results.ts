"use client";

import { useSyncExternalStore } from "react";

const KEY = "caminando:resultados";
const nothingToHear = () => () => {};

/** Address of the last list of results seen in this tab, filters included. Never leaves the browser. */
export function rememberResults(address: string) {
  try {
    sessionStorage.setItem(KEY, address);
  } catch {
    // Storage blocked: the way back leads to the whole list.
  }
}

function read(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function useLastResults(): string | null {
  return useSyncExternalStore(nothingToHear, read, () => null);
}
