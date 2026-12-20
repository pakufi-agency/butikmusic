export type SiteMode = "live-soon" | "full";

/**
 * NEXT_PUBLIC_SITE_MODE is inlined at build time.
 * Anything other than "full" means the holding page — the safe default.
 */
export const siteMode: SiteMode =
  process.env.NEXT_PUBLIC_SITE_MODE === "full" ? "full" : "live-soon";

export const isLiveSoon = siteMode === "live-soon";
