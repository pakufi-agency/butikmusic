"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ease } from "@/lib/motion";

type SubmitSuccessProps = {
  title: string;
  children: ReactNode;
  action?: ReactNode;
};

/** Confirmation: the parentheses close in around the message. */
export function SubmitSuccess({ title, children, action }: SubmitSuccessProps) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      className="flex min-h-[28rem] flex-col items-start justify-center gap-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-display-md flex items-center gap-[0.3em] font-medium">
        <motion.span
          aria-hidden
          className="text-signal font-extralight"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.1, ease: ease.out }}
        >
          (
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: ease.out, delay: 0.25 }}
        >
          {title}
        </motion.span>
        <motion.span
          aria-hidden
          className="text-signal font-extralight"
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.1, ease: ease.out }}
        >
          )
        </motion.span>
      </div>
      <motion.div
        className="text-lead text-mist max-w-[40ch]"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: ease.out, delay: 0.5 }}
      >
        {children}
      </motion.div>
      {action && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          {action}
        </motion.div>
      )}
    </motion.div>
  );
}
