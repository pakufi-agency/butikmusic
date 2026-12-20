"use client";

import { useSyncExternalStore } from "react";

/**
 * "Now" for deciding what is upcoming and what is past.
 *
 * Pages are prerendered, so the HTML uses the build time; once the page
 * hydrates, the browser's clock takes over. Read once per page load, so a list
 * never reshuffles while someone is looking at it.
 */
const BUILD_TIME = Number(process.env.NEXT_PUBLIC_BUILD_TIME ?? 0);
let clientNow: number | undefined;

const subscribe = () => () => {};
const getSnapshot = () => (clientNow ??= Date.now());
const getServerSnapshot = () => BUILD_TIME;

export function useNow(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
