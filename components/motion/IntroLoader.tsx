"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { markIntroDone, useIntroDone } from "@/lib/intro";
import { ease } from "@/lib/motion";

/**
 * First-visit intro: ink screen → ( ) open → BUTIK® rises → curtain lifts.
 * ~1.9s. Skipped for returning sessions and reduced motion (the boot script in
 * the root layout hides it before paint, so there is no flash).
 */
export function IntroLoader() {
  const alreadyDone = useIntroDone();
  const [finished, setFinished] = useState(false);
  if (alreadyDone || finished) return null;

  return (
    <motion.div
      aria-hidden
      className="intro-loader bg-ink fixed inset-0 z-[110] flex items-center justify-center"
      initial={{ y: "0%" }}
      animate={{ y: "-100%" }}
      transition={{ duration: 0.75, ease: ease.inOut, delay: 1.15 }}
      onAnimationComplete={() => {
        markIntroDone();
        setFinished(true);
      }}
    >
      <div className="text-paper flex w-[min(78vw,56rem)] items-center gap-[3vw]">
        <motion.span
          className="text-[clamp(2.5rem,7vw,6rem)] leading-none font-extralight"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: ease.out, delay: 0.05 }}
        >
          (
        </motion.span>
        <Logo tone="white" reveal="mount" delay={0.2} title="" className="flex-1" />
        <motion.span
          className="text-[clamp(2.5rem,7vw,6rem)] leading-none font-extralight"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: ease.out, delay: 0.05 }}
        >
          )
        </motion.span>
      </div>
    </motion.div>
  );
}
