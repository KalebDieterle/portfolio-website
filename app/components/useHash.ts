"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export const readHash = () => window.location.hash.slice(1);

/** The part of the address after "#". Empty while the page is being prerendered. */
export function useHash(): string {
  return useSyncExternalStore(subscribe, readHash, () => "");
}
