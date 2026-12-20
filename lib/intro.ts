"use client";

import { useSyncExternalStore } from "react";

/**
 * The intro loader plays once per session. A tiny inline script in the root
 * layout sets <html data-intro="play|seen"> before first paint; the loader
 * flips it to "seen" and fires INTRO_DONE_EVENT when its curtain lifts.
 */
export const INTRO_KEY = "butik-intro";
export const INTRO_DONE_EVENT = "butik:intro-done";

export const introBootScript = `try{var d=document.documentElement;d.dataset.intro=(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)?"seen":"play"}catch(e){document.documentElement.dataset.intro="seen"}`;

function subscribe(onChange: () => void) {
  window.addEventListener(INTRO_DONE_EVENT, onChange);
  return () => window.removeEventListener(INTRO_DONE_EVENT, onChange);
}

/** True once the intro is out of the way (or was never going to play). */
export function useIntroDone(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.intro !== "play",
    () => false,
  );
}

export function markIntroDone() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    // private mode etc. — the intro just plays again next time
  }
  document.documentElement.dataset.intro = "seen";
  window.dispatchEvent(new Event(INTRO_DONE_EVENT));
}
