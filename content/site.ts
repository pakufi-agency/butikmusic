export type NavItem = { label: string; href: string };
export type Social = { label: string; href: string };

const instagram = "https://www.instagram.com/butik__music/";

export const site = {
  name: "BUTIK®",
  descriptor: "Music Agency",
  tagline: "Sound with intention™",
  status: "Live Soon",
  email: "info@butikmusic.com",
  url: "https://butikmusic.com",
  description:
    "BUTIK® is a boutique music agency for booking and artist management. Sound with intention™.",
  nav: [
    { label: "Artists", href: "/artists" },
    { label: "Events", href: "/events" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  /** The artist application: last in every menu, highlighted. */
  apply: { label: "Apply as an artist", href: "/artist-form" } satisfies NavItem,
  instagram,
  // TODO(content): SoundCloud and Spotify are still placeholders.
  socials: [
    { label: "Instagram", href: instagram },
    { label: "SoundCloud", href: "https://soundcloud.com/" },
    { label: "Spotify", href: "https://open.spotify.com/" },
  ] satisfies Social[],
  /**
   * Optional ambient loop for the sound toggle (e.g. "/audio/ambient.mp3").
   * Leave empty to use the built-in synthesised "club next door".
   */
  ambientSrc: "" as string,
  buildYear: process.env.NEXT_PUBLIC_BUILD_YEAR ?? "2026",
} as const;
