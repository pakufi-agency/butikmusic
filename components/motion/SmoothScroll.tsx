"use client";

import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useMediaQuery } from "@/lib/use-media-query";

const LenisContext = createContext<Lenis | null>(null);

/** The active Lenis instance, or null (reduced motion / not mounted yet). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Lenis smooth scroll. Lenis drives native scroll, so Framer Motion's
 * useScroll / whileInView stay in sync with it automatically.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduce) return;
    const instance = new Lenis({ autoRaf: true, lerp: 0.1, anchors: true });
    // Publishing the instance to context is the point of this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);
    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, [reduce]);

  // reducedMotion="user": with prefers-reduced-motion, Framer skips transform
  // animations (reveals, curtains) and keeps simple opacity fades. Scroll-bound
  // values aren't covered, so parallax checks useReducedMotion() itself.
  return (
    <LenisContext.Provider value={lenis}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
