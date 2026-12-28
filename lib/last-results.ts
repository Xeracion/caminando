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

const MINE_KEY = "caminando:mis-becas";

/** Kept when someone asks for their grants by email, so that the page they confirm on can take them back. */
export function rememberMyGrants(address: string) {
  try {
    localStorage.setItem(MINE_KEY, address);
  } catch {
    // Storage blocked: the email carries the address too.
  }
}

function readMine(): string | null {
  try {
    return localStorage.getItem(MINE_KEY);
  } catch {
    return null;
  }
}

export function useMyGrants(): string | null {
  return useSyncExternalStore(nothingToHear, readMine, () => null);
}

export function useLastResults(): string | null {
  return useSyncExternalStore(nothingToHear, read, () => null);
}
