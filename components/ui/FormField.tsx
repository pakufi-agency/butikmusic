"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
};

/**
 * ARIA wiring for a control inside <Field>: points screen readers at the
 * error when there is one, otherwise at the hint.
 */
export function fieldA11y(id: string, error?: string, hint?: boolean) {
  return {
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  };
}

/** Label + control + animated error. */
export function Field({ id, label, required, error, hint, children, className }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="eyebrow">
        {label}
        {required && (
          <span aria-hidden className="text-signal">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-mist/70 text-xs">
          {hint}
        </p>
      )}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            className="text-signal text-sm"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const control =
  "peer w-full border-0 border-b border-mist/30 bg-transparent px-0 py-3 text-lg text-paper placeholder:text-mist/35 transition-colors duration-300 focus:border-signal focus:ring-0 focus:outline-none aria-[invalid=true]:border-signal";

/** Signal bar that draws in under a focused control. */
function FocusBar() {
  return (
    <span
      aria-hidden
      className="bg-signal ease-expo pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 peer-focus:scale-x-100"
    />
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <div className="relative">
      <input {...props} className={cn(control, className)} />
      <FocusBar />
    </div>
  );
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <div className="relative">
      <textarea {...props} className={cn(control, "min-h-36 resize-y", className)} />
      <FocusBar />
    </div>
  );
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select {...props} className={cn(control, "bg-ink appearance-none pr-8", className)}>
        {children}
      </select>
      <span
        aria-hidden
        className="text-mist pointer-events-none absolute top-1/2 right-1 -translate-y-1/2"
      >
        ↓
      </span>
      <FocusBar />
    </div>
  );
}

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & { label: ReactNode; error?: string };

export function Checkbox({ label, error, id, className, ...props }: CheckboxProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-mist flex cursor-pointer items-start gap-3 text-sm">
        <input
          {...props}
          id={id}
          type="checkbox"
          className="border-mist/50 checked:border-signal checked:bg-signal mt-0.5 size-5 shrink-0 cursor-pointer appearance-none rounded-sm border bg-transparent transition-colors"
        />
        <span>{label}</span>
      </label>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            className="text-signal text-sm"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Off-screen field bots fill in and people never see. */
export function Honeypot(props: ComponentProps<"input">) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input {...props} type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
