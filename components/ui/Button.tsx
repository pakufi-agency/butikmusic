import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "signal" | "outline";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Label for the custom cursor. */
  cursor?: string;
};

type ButtonAsLink = CommonProps & { href: string; external?: boolean };
type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & { href?: undefined };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/*
 * Contrast: paper on signal is ~4.2:1 (fails AA for small text), so filled
 * signal surfaces always carry ink text (~5:1).
 */
const base =
  "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-[0.04em] transition-colors duration-500 ease-expo disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, { root: string; sweep: string }> = {
  signal: { root: "bg-signal text-ink", sweep: "bg-paper" },
  outline: {
    root: "border border-paper/40 text-paper hover:text-ink hover:border-signal",
    sweep: "bg-signal",
  },
};

function Inner({ children, variant }: { children: ReactNode; variant: Variant }) {
  return (
    <>
      {/* Fill sweeps up from below. */}
      <span
        aria-hidden
        className={cn(
          "ease-expo absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0",
          variants[variant].sweep,
        )}
      />
      {/* Label swaps vertically. */}
      <span className="relative block overflow-hidden">
        <span className="ease-expo block transition-transform duration-500 group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="ease-expo absolute inset-0 block translate-y-full transition-transform duration-500 group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </>
  );
}

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "signal";
  const classes = cn(base, variants[variant].root, props.className);

  if (props.href !== undefined) {
    const { href, external, children, cursor } = props;
    if (external) {
      return (
        <a href={href} className={classes} data-cursor={cursor} target="_blank" rel="noreferrer">
          <Inner variant={variant}>{children}</Inner>
        </a>
      );
    }
    return (
      <Link href={href} className={classes} data-cursor={cursor}>
        <Inner variant={variant}>{children}</Inner>
      </Link>
    );
  }

  const { children, cursor, variant: _v, className: _c, href: _h, ...rest } = props;
  void _v;
  void _c;
  void _h;
  return (
    <button {...rest} className={classes} data-cursor={cursor}>
      <Inner variant={variant}>{children}</Inner>
    </button>
  );
}
