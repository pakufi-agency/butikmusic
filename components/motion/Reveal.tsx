"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { duration, ease, rise, stagger as staggerTokens } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Rise + fade on enter. The SectionReveal wrapper used across the site. */
export function Reveal({ children, className, delay = 0, y = rise }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: duration.standard + 0.2, ease: ease.out, delay }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
};

/** Parent that staggers its <RevealItem> children into view. */
export function RevealGroup({ children, className, stagger = staggerTokens.base }: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: rise },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: ease.out } },
      }}
    >
      {children}
    </motion.div>
  );
}
