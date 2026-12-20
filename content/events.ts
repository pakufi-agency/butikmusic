import type { StaticImageData } from "next/image";
import { getArtist } from "@/content/artists";
import { images } from "@/lib/images";

/**
 * PLACEHOLDER EVENTS — fictional shows for layout only. Venues, dates, ticket
 * links and photos are stand-ins (the photos reuse the brand images).
 *
 * Upcoming vs. past is worked out from the date at view time, so an event
 * moves into the archive by itself once its day is over: never flag it by hand.
 * To add photos after a show, fill its `gallery`.
 */

export type TicketStatus = "on-sale" | "sold-out" | "free" | "soon";

export type GalleryPhoto = { image: StaticImageData; alt: string };

export type BEvent = {
  slug: string;
  title: string;
  /** Slugs from content/artists.ts. */
  artists: string[];
  /** Local date of the show, YYYY-MM-DD. */
  date: string;
  /** Doors / set time, local, HH:MM. */
  time?: string;
  venue: string;
  city: string;
  country: string;
  cover: StaticImageData;
  summary: string;
  ticketUrl?: string;
  ticketStatus?: TicketStatus;
  /** Photos from the night. Usually filled in after the show. */
  gallery: GalleryPhoto[];
};

const shot = (image: StaticImageData, alt: string): GalleryPhoto => ({ image, alt });

export const events: BEvent[] = [
  // — Upcoming —
  {
    slug: "vesna-tirana-dec-2026",
    title: "Vesna — Extended Set",
    artists: ["vesna"],
    date: "2026-12-19",
    time: "23:00",
    venue: "Kino Lumi",
    city: "Tirana",
    country: "AL",
    cover: images.silhouette,
    summary: "Five hours, one room, no lights but red.",
    ticketUrl: "https://example.com/tickets",
    ticketStatus: "on-sale",
    gallery: [],
  },
  {
    slug: "mira-solenne-new-year-2026",
    title: "New Year's Sunrise",
    artists: ["mira-solenne"],
    date: "2026-12-31",
    time: "22:00",
    venue: "Casa Maré",
    city: "Lisbon",
    country: "PT",
    cover: images.haze,
    summary: "Midnight to sunrise over the river.",
    ticketStatus: "sold-out",
    gallery: [],
  },
  {
    slug: "kael-orun-live-berlin-2027",
    title: "Kael Orun Live",
    artists: ["kael-orun"],
    date: "2027-01-23",
    time: "21:00",
    venue: "Halle 9",
    city: "Berlin",
    country: "DE",
    cover: images.ghost,
    summary: "Modular, tape and a quadraphonic room.",
    ticketUrl: "https://example.com/tickets",
    ticketStatus: "on-sale",
    gallery: [],
  },
  {
    slug: "noor-atlas-half-light-2027",
    title: "Half-Light",
    artists: ["noor-atlas"],
    date: "2027-02-13",
    time: "20:00",
    venue: "The Lantern Room",
    city: "London",
    country: "UK",
    cover: images.portrait,
    summary: "An intimate live set, seated, candles only.",
    ticketUrl: "https://example.com/tickets",
    ticketStatus: "on-sale",
    gallery: [],
  },
  {
    slug: "butik-night-02",
    title: "BUTIK® Night 02",
    artists: ["vesna", "mira-solenne", "kael-orun"],
    date: "2027-03-06",
    time: "22:00",
    venue: "Hangar 4",
    city: "Tirana",
    country: "AL",
    cover: images.wash,
    summary: "The roster, one night, three rooms.",
    ticketStatus: "soon",
    gallery: [],
  },
  {
    slug: "ilan-roche-scores-live-2027",
    title: "Scores, Live",
    artists: ["ilan-roche"],
    date: "2027-03-27",
    time: "19:30",
    venue: "Salle Ombre",
    city: "Paris",
    country: "FR",
    cover: images.sunRock,
    summary: "Piano, string quartet and field recordings.",
    ticketUrl: "https://example.com/tickets",
    ticketStatus: "on-sale",
    gallery: [],
  },

  // — Past —
  {
    slug: "butik-night-01",
    title: "BUTIK® Night 01",
    artists: ["vesna", "noor-atlas"],
    date: "2026-11-22",
    time: "22:00",
    venue: "Hangar 4",
    city: "Tirana",
    country: "AL",
    cover: images.wash,
    summary: "The first one. Sold out, and nobody left early.",
    gallery: [
      shot(images.wash, "The main room washed in red light"),
      shot(images.silhouette, "Vesna behind the decks, motion-blurred"),
      shot(images.portrait, "Noor Atlas mid-song"),
      shot(images.haze, "The crowd in orange haze"),
      shot(images.horizon, "Last light over the room at closing"),
      shot(images.ghost, "A dancer caught between beams"),
    ],
  },
  {
    slug: "ilan-roche-sound-and-silk-2026",
    title: "Sound & Silk",
    artists: ["ilan-roche"],
    date: "2026-10-18",
    time: "19:00",
    venue: "Galerie Nord",
    city: "Paris",
    country: "FR",
    cover: images.sunRock,
    summary: "A live score for a runway show.",
    gallery: [
      shot(images.sunRock, "Stage set at dusk"),
      shot(images.horizon, "The runway under a red line of light"),
      shot(images.portrait, "Backstage portrait"),
      shot(images.wash, "Lights fading after the final look"),
    ],
  },
  {
    slug: "mira-solenne-closing-2026",
    title: "Season Closing",
    artists: ["mira-solenne"],
    date: "2026-09-27",
    time: "18:00",
    venue: "Sa Calma",
    city: "Ibiza",
    country: "ES",
    cover: images.haze,
    summary: "A sunset-to-close set to end the summer.",
    gallery: [
      shot(images.haze, "The terrace at sunset"),
      shot(images.sunRock, "Sun dropping behind the rocks"),
      shot(images.ghost, "Dancers on the terrace"),
      shot(images.silhouette, "Mira at the decks"),
      shot(images.wash, "The last record"),
    ],
  },
  {
    slug: "kael-orun-field-sessions-2026",
    title: "Field Sessions",
    artists: ["kael-orun"],
    date: "2026-08-15",
    time: "20:30",
    venue: "Spreeufer",
    city: "Berlin",
    country: "DE",
    cover: images.ghost,
    summary: "An open-air live set by the river.",
    gallery: [
      shot(images.ghost, "Figures moving through the haze"),
      shot(images.horizon, "The skyline at the end of the set"),
      shot(images.haze, "The crowd by the water"),
    ],
  },
  {
    slug: "noor-atlas-summer-nights-2026",
    title: "Summer Nights",
    artists: ["noor-atlas"],
    date: "2026-07-04",
    time: "20:00",
    venue: "Rosewood Hall",
    city: "London",
    country: "UK",
    cover: images.portrait,
    summary: "A headline show with a four-piece band.",
    gallery: [
      shot(images.portrait, "Noor Atlas under a slice of light"),
      shot(images.wash, "Stage glow from the balcony"),
      shot(images.silhouette, "The band in silhouette"),
      shot(images.haze, "The room during the encore"),
    ],
  },
];

/* ——— helpers ——— */

export const DAY = 24 * 60 * 60 * 1000;
/** Shows run past midnight: one stays "upcoming" until 06:00 UTC the next morning. */
const LATE_NIGHT = 6 * 60 * 60 * 1000;

/** UTC midnight of the show's date. Dates are compared by day, not by hour. */
function dayStart(e: BEvent) {
  return Date.parse(`${e.date}T00:00:00Z`);
}

/** One rule for the whole site: the events page, event pages and the next-show bar. */
export function isUpcoming(e: BEvent, now: number) {
  return now < dayStart(e) + DAY + LATE_NIGHT;
}

/** Whole calendar days (UTC) from today to the show; 0 on the night itself. */
export function daysUntil(e: BEvent, now: number) {
  return Math.max(0, Math.round(dayStart(e) / DAY) - Math.floor(now / DAY));
}

export function splitEvents(list: BEvent[], now: number) {
  const upcoming = list.filter((e) => isUpcoming(e, now)).sort((a, b) => dayStart(a) - dayStart(b));
  const past = list.filter((e) => !isUpcoming(e, now)).sort((a, b) => dayStart(b) - dayStart(a));
  return { upcoming, past };
}

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

/** Display names of an event's lineup (falls back to the slug for guests). */
export function lineupNames(e: BEvent): string[] {
  return e.artists.map((slug) => getArtist(slug)?.name ?? slug);
}

export function eventsForArtist(artistSlug: string) {
  return events.filter((e) => e.artists.includes(artistSlug));
}

// Fixed locale and UTC so server and browser print the same string.
const fmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts });
const fDay = fmt({ day: "2-digit" });
const fMonth = fmt({ month: "short" });
const fWeekday = fmt({ weekday: "short" });
const fYear = fmt({ year: "numeric" });
const fLong = fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" });

export function eventDate(e: BEvent) {
  const d = new Date(dayStart(e));
  return {
    day: fDay.format(d),
    month: fMonth.format(d),
    weekday: fWeekday.format(d),
    year: fYear.format(d),
    long: fLong.format(d),
  };
}

export const ticketLabel: Record<TicketStatus, string> = {
  "on-sale": "Tickets",
  "sold-out": "Sold out",
  free: "Free entry",
  soon: "Tickets soon",
};
