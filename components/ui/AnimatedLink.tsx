import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type AnimatedLinkProps = {
  href: string;
  children: ReactNode;
  /** "underline" draws a line in; "swap" rolls the text vertically. */
  variant?: "underline" | "swap";
  className?: string;
  external?: boolean;
  cursor?: string;
  ariaCurrent?: "page";
  onClick?: () => void;
};

export function AnimatedLink({
  href,
  children,
  variant = "underline",
  className,
  external,
  cursor,
  ariaCurrent,
  onClick,
}: AnimatedLinkProps) {
  const body =
    variant === "swap" ? (
      <span className="relative block overflow-hidden">
        <span className="ease-expo block transition-transform duration-500 group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="text-signal ease-expo absolute inset-0 block translate-y-full transition-transform duration-500 group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    ) : (
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="bg-signal ease-expo absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />
      </span>
    );

  const classes = cn("group inline-block", className);

  if (external || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        data-cursor={cursor}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {body}
      </a>
    );
  }
  return (
    <Link
      href={href}
      className={classes}
      data-cursor={cursor}
      aria-current={ariaCurrent}
      onClick={onClick}
    >
      {body}
    </Link>
  );
}
