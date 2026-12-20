import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LiveSoon } from "@/components/sections/LiveSoon";
import { isLiveSoon } from "@/lib/site-mode";

/**
 * Wraps a marketing page so it renders the holding page in live-soon mode.
 * The check lives in each page (not the layout) so the layout always renders
 * {children}, which Next.js needs to validate instant navigation.
 */
/**
 * A hidden page's own title, description and share image must not leak while
 * the holding page shows: in live-soon mode it falls back to the root metadata.
 */
export function gatedMetadata(metadata: Metadata): Metadata {
  return isLiveSoon ? {} : metadata;
}

export function gated<P>(Page: (props: P) => ReactNode | Promise<ReactNode>) {
  return function GatedPage(props: P) {
    return isLiveSoon ? <LiveSoon /> : Page(props);
  };
}
