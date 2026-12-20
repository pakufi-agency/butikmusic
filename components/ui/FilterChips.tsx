"use client";

import { cn } from "@/lib/cn";

export type FilterOption<T extends string> = { id: T; label: string; count?: number };

type FilterChipsProps<T extends string> = {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Accessible name for the group, e.g. "Filter artists by genre". */
  label: string;
  className?: string;
  /** One swipeable row on phones; wraps from tablet up. */
  scrollOnMobile?: boolean;
};

/** Pill toggles: one active at a time. The active pill fills with paper. */
export function FilterChips<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
  scrollOnMobile,
}: FilterChipsProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "flex gap-2",
        scrollOnMobile
          ? "[scrollbar-width:none] flex-nowrap overflow-x-auto md:flex-wrap md:overflow-visible"
          : "flex-wrap",
        className,
      )}
    >
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          data-cursor="Filter"
          className={cn(
            "ease-expo shrink-0 rounded-full border px-4 py-2 text-sm whitespace-nowrap transition-colors duration-500",
            value === o.id
              ? "bg-paper text-ink border-paper"
              : "border-mist/30 text-mist hover:border-paper hover:text-paper",
          )}
        >
          {o.label}
          {o.count !== undefined && <span className="opacity-60"> ({o.count})</span>}
        </button>
      ))}
    </div>
  );
}
