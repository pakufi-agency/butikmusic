"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ease } from "@/lib/motion";

type ToastProps = {
  message: string | null;
  onDismiss: () => void;
};

/** Small bottom toast for errors. Announced politely. */
export function Toast({ message, onDismiss }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            role="status"
            className="border-signal/50 bg-ink/95 text-paper pointer-events-auto flex max-w-md items-start gap-4 rounded-2xl border px-5 py-4 text-sm backdrop-blur"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.5, ease: ease.out }}
          >
            <span className="bg-signal mt-1.5 size-2 shrink-0 rounded-full" aria-hidden />
            <p className="flex-1">{message}</p>
            <button
              type="button"
              onClick={onDismiss}
              className="text-mist hover:text-paper"
              aria-label="Dismiss"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
