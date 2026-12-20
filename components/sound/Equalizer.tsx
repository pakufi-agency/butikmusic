import { cn } from "@/lib/cn";

/** Four bars that dance while `on`. Decorative. */
export function Equalizer({ on, className }: { on: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("inline-flex h-3 items-end gap-[2px]", on && "eq-on", className)}
    >
      {[0, 0.25, 0.1, 0.4].map((d, i) => (
        <span
          key={i}
          className="eq-bar block h-full w-[2px] bg-current"
          style={{ animationDelay: `${-d}s`, animationDuration: `${0.7 + i * 0.13}s` }}
        />
      ))}
    </span>
  );
}
