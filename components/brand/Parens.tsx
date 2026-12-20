"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";

type ParensProps = {
  children: ReactNode;
  className?: string;
  /** Slow, endless expand/contract. */
  breathe?: boolean;
  /** Animate in when scrolled into view (default) or on mount. */
  trigger?: "inView" | "mount";
};

/**
 * The ( ) brand device. Frames a word, opens on entry, widens on hover.
 */
export function Parens({ children, className, breathe = false, trigger = "inView" }: ParensProps) {
  const reduce = useReducedMotion();
  const loop = breathe && !reduce;

  const side = (dir: -1 | 1) => ({
    hidden: { opacity: 0, x: dir * -14 },
    show: {
      opacity: 1,
      x: loop ? [0, dir * 6, 0] : 0,
      transition: loop
        ? {
            opacity: { duration: 0.8, ease: ease.out },
            x: { duration: 4.5, ease: "easeInOut" as const, repeat: Infinity, delay: 0.8 },
          }
        : { duration: 0.9, ease: ease.out },
    },
    hover: { x: dir * 8, transition: { duration: 0.5, ease: ease.out } },
  });

  const triggerProps =
    trigger === "mount"
      ? { animate: "show" }
      : { whileInView: "show", viewport: { once: true, amount: 0.6 } };

  return (
    <motion.span
      className={cn("inline-flex items-baseline gap-[0.35em] whitespace-nowrap", className)}
      initial="hidden"
      whileHover="hover"
      {...triggerProps}
    >
      <motion.span aria-hidden className="font-extralight" variants={side(-1)}>
        (
      </motion.span>
      <span>{children}</span>
      <motion.span aria-hidden className="font-extralight" variants={side(1)}>
        )
      </motion.span>
    </motion.span>
  );
}
