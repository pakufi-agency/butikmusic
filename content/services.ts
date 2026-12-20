import type { StaticImageData } from "next/image";
import { images } from "@/lib/images";

export type Service = {
  slug: string;
  index: string;
  title: string;
  /** One line for teasers. */
  short: string;
  body: string;
  includes: string[];
  image: StaticImageData;
};

export const services: Service[] = [
  {
    slug: "booking",
    index: "01",
    title: "Booking",
    short: "The right room, the right night.",
    body: "We place artists where they belong. Clubs, festivals, private events, brand moments. Fewer dates, better ones.",
    includes: [
      "Club & festival booking",
      "Touring & routing",
      "Private & brand events",
      "Contracts & advancing",
    ],
    image: images.silhouette,
  },
  {
    slug: "management",
    index: "02",
    title: "Artist Management",
    short: "A long view, held quietly.",
    body: "Strategy, releases, positioning, the hard calls. We build careers at the pace they need, not the pace the feed wants.",
    includes: ["Career strategy", "Release planning", "Team building", "Day-to-day management"],
    image: images.portrait,
  },
  {
    slug: "brand-sync",
    index: "03",
    title: "Brand & Sync",
    short: "Sound for brands that care how they sound.",
    body: "Partnerships, sync and commissions that fit the artist first. Fashion, film, spaces, campaigns.",
    includes: [
      "Brand partnerships",
      "Sync licensing",
      "Original commissions",
      "Creative direction",
    ],
    image: images.sunRock,
  },
  {
    slug: "events",
    index: "04",
    title: "Events",
    short: "Nights with a point of view.",
    body: "From intimate listening sessions to full productions. Concept, curation, line-up, delivery.",
    includes: ["Concept & curation", "Line-up building", "Production partners", "Showcases"],
    image: images.horizon,
  },
];
