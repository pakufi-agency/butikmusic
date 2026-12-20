"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";
import { LOGO_SEGMENTS, LOGO_VIEWBOX, LOGO_VIEWBOX_TIGHT } from "./logo-paths";

export type LogoTone = "white" | "black" | "red" | "grey" | "current";

const toneClass: Record<LogoTone, string> = {
  white: "text-paper",
  black: "text-ink",
  red: "text-signal",
  grey: "text-mist",
  current: "",
};

type LogoProps = {
  /** white on dark/photo (default), black on light, red for accents, grey for muted. */
  tone?: LogoTone;
  /** Crop the viewBox to the ink so the wordmark can bleed edge to edge. */
  bleed?: boolean;
  /**
   * Segment reveal: letters rise out of a mask one by one.
   * "mount" plays immediately (or when `play` turns true), "inView" when scrolled to.
   */
  reveal?: false | "mount" | "inView";
  /** With reveal="mount": hold the animation until this is true. */
  play?: boolean;
  delay?: number;
  className?: string;
  /** Accessible name. Pass "" when the wordmark is purely decorative. */
  title?: string;
};

export function Logo({
  tone = "white",
  bleed = false,
  reveal = false,
  play = true,
  delay = 0,
  className,
  title = "BUTIK®",
}: LogoProps) {
  const decorative = title === "";
  const segment: Variants = {
    hidden: { y: 64 },
    show: (i: number) => ({
      y: 0,
      transition: { duration: 1.1, ease: ease.out, delay: delay + i * 0.06 },
    }),
  };
  const animateProps =
    reveal === "mount"
      ? { initial: "hidden", animate: play ? "show" : "hidden" }
      : reveal === "inView"
        ? { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } }
        : {};

  return (
    <motion.svg
      viewBox={bleed ? LOGO_VIEWBOX_TIGHT : LOGO_VIEWBOX}
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className={cn("block h-auto w-full overflow-hidden", toneClass[tone], className)}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
      {...animateProps}
    >
      {LOGO_SEGMENTS.map((s, i) =>
        reveal ? (
          <motion.path key={s.id} d={s.d} custom={i} variants={segment} />
        ) : (
          <path key={s.id} d={s.d} />
        ),
      )}
    </motion.svg>
  );
}
