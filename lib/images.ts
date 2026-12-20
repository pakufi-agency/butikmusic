import type { StaticImageData } from "next/image";
import img01 from "@/public/images/butik-01.jpg";
import img02 from "@/public/images/butik-02.jpg";
import img03 from "@/public/images/butik-03.jpg";
import img04 from "@/public/images/butik-04.jpg";
import img05 from "@/public/images/butik-05.jpg";
import img06 from "@/public/images/butik-06.jpg";
import img07 from "@/public/images/butik-07.jpg";

/**
 * The seven brand images. Static imports give width/height and a blur
 * placeholder for free. Keep the grain: don't over-compress these.
 */
export const images = {
  /** Abstract red-orange wash fading to black. */
  wash: img01,
  /** Sun behind a rock, red reflection on water. */
  sunRock: img02,
  /** Black sky, glowing red horizon, a single streak. */
  horizon: img03,
  /** Motion-blurred silhouette against a red-orange sun. */
  silhouette: img04,
  /** Portrait, slice of light across the face. */
  portrait: img05,
  /** Blurred figure in orange haze. */
  haze: img06,
  /** Ghosted figure, deep orange. */
  ghost: img07,
} satisfies Record<string, StaticImageData>;

export type BrandImage = keyof typeof images;
