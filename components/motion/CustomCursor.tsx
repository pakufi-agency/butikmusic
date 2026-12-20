"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { ease } from "@/lib/motion";
import { FINE_POINTER, useMediaQuery } from "@/lib/use-media-query";

type CursorState = { mode: "idle" | "hover" | "label"; label?: string };

/**
 * Minimal circle that follows the pointer, grows over interactive elements and
 * shows a label for elements with data-cursor="View" etc.
 * Desktop (fine pointer) only — touch keeps the native behaviour.
 */
export function CustomCursor() {
  const enabled = useMediaQuery(FINE_POINTER);
  if (!enabled) return null;
  return <Cursor />;
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 45, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 600, damping: 45, mass: 0.4 });
  const [state, setState] = useState<CursorState>({ mode: "idle" });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      if (labelled?.dataset.cursor) {
        setState({ mode: "label", label: labelled.dataset.cursor });
        return;
      }
      if (target?.closest("a, button, [role='button'], label, select")) {
        setState({ mode: "hover" });
        return;
      }
      setState({ mode: "idle" });
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y]);

  const size = state.mode === "label" ? 84 : state.mode === "hover" ? 44 : 12;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[100]"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          backgroundColor: state.mode === "label" ? "var(--signal)" : "rgba(255,255,255,0)",
          borderColor: state.mode === "label" ? "var(--signal)" : "#ffffff",
        }}
        style={{
          borderWidth: 1,
          borderStyle: "solid",
          mixBlendMode: state.mode === "label" ? "normal" : "difference",
        }}
        transition={{ duration: 0.35, ease: ease.out }}
      >
        <AnimatePresence>
          {state.mode === "label" && (
            <motion.span
              key={state.label}
              className="text-ink text-[11px] font-medium tracking-[0.14em] uppercase"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {state.label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
