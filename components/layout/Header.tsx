"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { useLenis } from "@/components/motion/SmoothScroll";
import { SoundToggle } from "@/components/sound/SoundToggle";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";
import { NextShowBar } from "./NextShowBar";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const lenis = useLenis();
  const menuButton = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 300 && y > prev);
  });

  // Lock scroll while the menu is open; Escape closes it.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled && !open ? "bg-ink/70 backdrop-blur-md" : "bg-transparent",
        )}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        // Keyboard users tabbing back into the nav must see where focus is.
        onFocusCapture={() => setHidden(false)}
        transition={{ duration: 0.6, ease: ease.out }}
      >
        <div className="px-gutter flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="BUTIK® — home"
            className="relative z-10 w-28 md:w-36"
            data-cursor="Home"
          >
            <Logo tone="white" title="" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            <Suspense fallback={<NavLinks pathname={null} />}>
              <NavLinksWithPath />
            </Suspense>
            <SoundToggle />
            <Button
              href={site.apply.href}
              variant="outline"
              className="px-5 py-2.5 text-xs"
              cursor="Apply"
            >
              Apply as an artist
            </Button>
          </nav>

          <SoundToggle className="relative z-10 ml-auto md:hidden" />
          <button
            ref={menuButton}
            type="button"
            className="relative z-10 text-sm tracking-[0.04em] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="inline-flex items-baseline gap-1">
              <span aria-hidden className="font-extralight">
                (
              </span>
              {open ? "Close" : "Menu"}
              <span aria-hidden className="font-extralight">
                )
              </span>
            </span>
          </button>
        </div>
        <NextShowBar />
      </motion.header>

      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

function NavLinksWithPath() {
  const pathname = usePathname();
  return <NavLinks pathname={pathname} />;
}

function NavLinks({ pathname }: { pathname: string | null }) {
  return (
    <ul className="flex items-center gap-8 text-sm">
      {site.nav.map((item) => {
        const active = pathname?.startsWith(item.href) ?? false;
        return (
          <li key={item.href}>
            <AnimatedLink
              href={item.href}
              ariaCurrent={active ? "page" : undefined}
              className={active ? "text-signal" : "text-paper"}
            >
              {item.label}
            </AnimatedLink>
          </li>
        );
      })}
    </ul>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const firstLink = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    firstLink.current?.focus();
  }, []);

  const links = [...site.nav, site.apply];

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-lenis-prevent
      className="bg-ink px-gutter fixed inset-0 z-40 flex flex-col justify-between pt-[calc(var(--header-h)+2rem)] pb-10 md:hidden"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.7, ease: ease.inOut }}
    >
      <nav aria-label="Mobile">
        <ul className="flex flex-col gap-2">
          {links.map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.8, ease: ease.out, delay: 0.25 + i * 0.06 }}
              >
                <Link
                  ref={i === 0 ? firstLink : undefined}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "active:text-signal block py-1 text-[clamp(2.5rem,11vw,4rem)] leading-none font-medium tracking-[-0.03em] transition-colors",
                    item.href === site.apply.href && "text-signal",
                  )}
                >
                  {item.label}
                </Link>
              </motion.div>
            </li>
          ))}
        </ul>
      </nav>
      <motion.div
        className="text-mist flex flex-col gap-3 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.6 } }}
        exit={{ opacity: 0 }}
      >
        <a href={`mailto:${site.email}`} className="text-paper">
          {site.email}
        </a>
        <p>{site.tagline}</p>
      </motion.div>
    </motion.div>
  );
}
