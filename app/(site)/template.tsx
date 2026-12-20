"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ease } from "@/lib/motion";
import { isLiveSoon } from "@/lib/site-mode";

/**
 * Route transition. A template remounts on every navigation, so each new page
 * enters behind a signal curtain that wipes upward, then rises into place.
 */
export default function Template({ children }: { children: ReactNode }) {
  if (isLiveSoon) return children;
  return (
    <>
      <motion.div
        aria-hidden
        className="bg-signal pointer-events-none fixed inset-0 z-[60]"
        style={{ originY: 0 }}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.85, ease: ease.inOut }}
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: ease.out, delay: 0.25 }}
      >
        {children}
      </motion.div>
    </>
  );
}
