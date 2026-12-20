"use client";

import { motion } from "framer-motion";
import { createElement } from "react";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";

type RevealLinesProps = {
  /** One string per visual line. */
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  /** "inView" (default) or "mount"; with "mount", `play` can hold it back. */
  trigger?: "inView" | "mount";
  play?: boolean;
  id?: string;
};

/** Headline that reveals line by line from behind a mask. */
export function RevealLines({
  lines,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  trigger = "inView",
  play = true,
  id,
}: RevealLinesProps) {
  const triggerProps =
    trigger === "mount"
      ? { animate: play ? "show" : "hidden" }
      : { whileInView: "show", viewport: { once: true, amount: 0.3 } };

  const content = (
    <motion.span className="block" initial="hidden" {...triggerProps}>
      {lines.map((line, i) => (
        <span key={i} className={cn("block overflow-hidden pb-[0.06em]", lineClassName)}>
          <motion.span
            className="block"
            variants={{
              hidden: { y: "110%" },
              show: {
                y: "0%",
                transition: { duration: 1.1, ease: ease.out, delay: delay + i * 0.09 },
              },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );

  return createElement(as, { id, className, "aria-label": lines.join(" ") }, content);
}
