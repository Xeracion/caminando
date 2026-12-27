"use client";

import { useSyncExternalStore } from "react";

const KEY = "caminando:guardadas";
const EVENT = "caminando:guardadas";
const NONE: string[] = [];

let cachedRaw: string | null = null;
let cached: string[] = NONE;

function read(): string[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return cached; // storage blocked: keep whatever this visit holds
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const value: unknown = JSON.parse(raw ?? "[]");
      cached = Array.isArray(value) ? value.filter((v) => typeof v === "string") : NONE;
    } catch {
      cached = NONE;
    }
  }
  return cached;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Slugs of the grants saved on this device. Nothing leaves the browser. */
export function useSaved(): string[] {
  return useSyncExternalStore(subscribe, read, () => NONE);
}

export function toggleSaved(slug: string) {
  const current = read();
  const next = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug];
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    cached = next;
  }
  window.dispatchEvent(new Event(EVENT));
}
