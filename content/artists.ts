import type { StaticImageData } from "next/image";
import { images } from "@/lib/images";
import reaPhoto from "@/public/images/artists/rea.jpg";

/**
 * ROSTER — Rea is real (from her 2026 press kit); the others are fictional
 * placeholders for layout only.
 * The shape mirrors what a CMS (Sanity / Notion) would return, so this file can
 * later be swapped for a fetch without touching the components.
 */

export type EmbedPlatform = "Spotify" | "SoundCloud" | "YouTube";

export type Artist = {
  slug: string;
  name: string;
  role: string;
  genres: string[];
  basedIn: string;
  image: StaticImageData;
  /** One short, sparse line. */
  summary: string;
  bio: string[];
  socials: { label: string; href: string }[];
  /** Leave url empty to show a placeholder block. */
  embeds: { platform: EmbedPlatform; url?: string }[];
  press: { quote: string; source: string }[];
  /** Selected past shows / residencies, shown as a list on the artist page. */
  highlights?: string[];
  /** Short audio preview (public path), played on hover when sound is on. */
  preview?: string;
  featured?: boolean;
};

export const artists: Artist[] = [
  {
    slug: "rea",
    name: "Rea",
    role: "DJ / Radio host",
    genres: ["Minimal techno", "Indie dance", "Electronica", "Hardgroove"],
    basedIn: "Tirana",
    // Press photo "REA-10", treated to the BUTIK look with scripts/butik-grade.py (portrait mode).
    image: reaPhoto,
    summary: "Hypnotic, powerful sets that nobody can stand still for.",
    bio: [
      "Hypnotic and powerful: sets people can't help but dance to.",
      "Rea Lemnusha is one of the bright voices of Albania's electronic scene. Born and based in Tirana, she connects her roots and culture with the music; to her, electronic music is the universal language between people from different backgrounds.",
      "A versatile DJ who reads the room, the hour and the crowd, she moves between minimal techno, indie dance, electronica and hardgroove. Her main inspiration? Jazz.",
      "Since May 2023 she hosts Elektronom, her own radio show and event series on Radio Tirana, the national public radio. By 2024 it had featured more than 100 DJs and producers, with guests including Bussi, Shera, Martz Music, DJ Cabana, Andrea Love, Andrea Zarco and Javier Ferreira.",
    ],
    socials: [{ label: "Instagram", href: "https://www.instagram.com/realemnusha/" }],
    // TODO(content): add her SoundCloud / Mixcloud embed URLs.
    embeds: [{ platform: "SoundCloud" }],
    press: [],
    highlights: [
      "Amsterdam Dance Event — Melodic Techno Room Generator, Amsterdam",
      "Kopflang Club, Lucerne — with Fatima Hajji",
      "HOR Berlin — recorded set",
      "Cabana Libre, Barcelona",
      "M7 Club, Barcelona",
      "Circle Wave, Rome",
      "Zoe Garden, Istanbul",
      "Club NL, Amsterdam",
      "Innermusica Festival, Florina",
      "Turtle Festival, Dhërmi",
      "SouthOutdoor Festival, Borsh",
      "Resident — Elektronom Events, Tunnel Club, Tirana",
    ],
    preview: "/audio/previews/rea.mp3",
    featured: true,
  },
  {
    slug: "mira-solenne",
    name: "Mira Solenne",
    role: "DJ / Producer",
    genres: ["Deep house", "Organic"],
    basedIn: "Lisbon",
    image: images.haze,
    summary: "Slow-burn sets that end at sunrise.",
    bio: [
      "Long sets. Warm low end. A room that forgets the time.",
      "Mira builds from silence and lets each record earn its place. Residencies across the Iberian coast, a debut EP due in spring.",
    ],
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "SoundCloud", href: "https://soundcloud.com/" },
    ],
    embeds: [{ platform: "SoundCloud" }, { platform: "Spotify" }],
    press: [{ quote: "Patient, hypnotic, unhurried.", source: "Placeholder Magazine" }],
    featured: true,
  },
  {
    slug: "kael-orun",
    name: "Kael Orun",
    role: "Live act",
    genres: ["Downtempo", "Ambient"],
    basedIn: "Berlin",
    image: images.ghost,
    summary: "Machines, tape, and a lot of space.",
    bio: [
      "A live set built from modular hardware and old tape loops.",
      "Kael plays rooms that listen: galleries, late-night stages, closing slots.",
    ],
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "Bandcamp", href: "https://bandcamp.com/" },
    ],
    embeds: [{ platform: "YouTube" }, { platform: "Spotify" }],
    press: [{ quote: "Music that breathes.", source: "Placeholder Weekly" }],
    featured: true,
  },
  {
    slug: "noor-atlas",
    name: "Noor Atlas",
    role: "Vocalist / Songwriter",
    genres: ["Alt R&B", "Electronic"],
    basedIn: "London",
    image: images.portrait,
    summary: "A voice that sits close to the mic.",
    bio: [
      "Late-night songs written in half-light.",
      "Noor writes, sings and produces with a small circle of collaborators. Two singles out, more on the way.",
    ],
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/" },
      { label: "Spotify", href: "https://open.spotify.com/" },
    ],
    embeds: [{ platform: "Spotify" }, { platform: "YouTube" }],
    press: [{ quote: "Intimate and exact.", source: "Placeholder Review" }],
    featured: true,
  },
  {
    slug: "vesna",
    name: "Vesna",
    role: "DJ",
    genres: ["Techno", "Hypnotic"],
    basedIn: "Tirana",
    image: images.silhouette,
    summary: "Relentless, then suddenly tender.",
    bio: [
      "Hypnotic techno with an ear for the turn.",
      "Vesna moves between peak-time pressure and long, weightless breaks.",
    ],
    socials: [{ label: "Instagram", href: "https://www.instagram.com/" }],
    embeds: [{ platform: "SoundCloud" }],
    press: [],
  },
  {
    slug: "ilan-roche",
    name: "Ilan Roche",
    role: "Composer / Producer",
    genres: ["Score", "Neo-classical"],
    basedIn: "Paris",
    image: images.sunRock,
    summary: "Scores for film, fashion and the space between.",
    bio: [
      "Piano, strings, and processed field recordings.",
      "Ilan writes for film, runway and installation. Available for sync and commissions.",
    ],
    socials: [{ label: "Website", href: "https://example.com/" }],
    embeds: [{ platform: "Spotify" }],
    press: [{ quote: "Cinematic without excess.", source: "Placeholder Journal" }],
  },
];

export function getArtist(slug: string): Artist | undefined {
  return artists.find((a) => a.slug === slug);
}

/** Home page shows three: the first three flagged `featured`, in roster order. */
export const featuredArtists = artists.filter((a) => a.featured).slice(0, 3);

/** URL-friendly genre key, used by the roster filter (?genre=): "Alt R&B" → "alt-r-b". */
export const genreKey = (genre: string) =>
  genre
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
