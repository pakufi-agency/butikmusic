"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/content/site";
import { useIntroDone } from "@/lib/intro";
import { images } from "@/lib/images";
import { ease } from "@/lib/motion";
import { FINE_POINTER, useMediaQuery } from "@/lib/use-media-query";

/**
 * Holding page. Matches "Web Live Soon Desktop/Mobile" mockups:
 * labels top, ( Live Soon ) centred with parens pushed wide, BUTIK® bleeding
 * edge to edge (bottom on desktop, lower third on mobile).
 */

export function LiveSoon() {
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  const finePointer = useMediaQuery(FINE_POINTER);

  // Very subtle pointer parallax on the silhouette (desktop only).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 40, damping: 20 });
  const sy = useSpring(py, { stiffness: 40, damping: 20 });
  const bgX = useTransform(sx, (v) => v * -14);
  const bgY = useTransform(sy, (v) => v * -10);

  useEffect(() => {
    if (!finePointer || reduce) return;
    const onMove = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [finePointer, reduce, px, py]);

  const state = ready ? "show" : "hidden";
  const fade = (delay: number) => ({
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: ease.out, delay } },
  });
  const paren = (dir: -1 | 1) => ({
    hidden: { opacity: 0, x: dir * 60 },
    show: {
      opacity: 1,
      x: reduce ? 0 : [dir * 60, 0, dir * 10, 0],
      transition: reduce
        ? { duration: 0.6 }
        : {
            opacity: { duration: 1, ease: ease.out, delay: 0.1 },
            x: {
              duration: 6,
              times: [0, 0.2, 0.6, 1],
              ease: "easeInOut" as const,
              delay: 0.1,
              repeat: Infinity,
              repeatDelay: 0,
              repeatType: "loop" as const,
            },
          },
    },
  });

  return (
    <main className="bg-ink text-paper relative h-[100svh] min-h-[560px] w-full overflow-hidden">
      {/* Background — slow breathe + pointer parallax */}
      <motion.div className="absolute -inset-[3%]" style={{ x: bgX, y: bgY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={ready ? { scale: reduce ? 1 : [1.08, 1, 1.03, 1], opacity: 1 } : undefined}
          transition={{
            opacity: { duration: 1.2, ease: ease.out },
            scale: reduce
              ? { duration: 0 }
              : { duration: 18, ease: "easeInOut", repeat: Infinity, times: [0, 0.15, 0.6, 1] },
          }}
        >
          <Image
            src={images.silhouette}
            alt=""
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[50%_40%]"
          />
        </motion.div>
      </motion.div>

      <h1 className="sr-only">
        {site.name} — {site.descriptor}. {site.tagline}. {site.status}.
      </h1>

      {/* Top labels */}
      <motion.div
        className="absolute inset-x-0 top-0 flex justify-between px-[7.5vw] pt-[8vw] text-[clamp(11px,2.9vw,16px)] font-light md:px-[3.4vw] md:pt-[2.6vw] md:text-[1.55vw]"
        initial="hidden"
        animate={state}
        variants={fade(0.15)}
      >
        <p>{site.descriptor}</p>
        <p>{site.tagline}</p>
      </motion.div>

      {/* ( Live Soon ) */}
      <div
        aria-hidden
        className="absolute inset-x-[7%] top-1/2 flex -translate-y-1/2 items-center justify-between md:inset-x-[14%]"
      >
        <motion.span
          className="text-[9vw] leading-none font-extralight md:text-[5.4vw]"
          initial="hidden"
          animate={state}
          variants={paren(-1)}
        >
          (
        </motion.span>
        <motion.span
          className="text-[clamp(14px,3.8vw,22px)] font-light tracking-[0.01em] md:text-[1.9vw]"
          initial="hidden"
          animate={state}
          variants={fade(0.35)}
        >
          {site.status}
        </motion.span>
        <motion.span
          className="text-[9vw] leading-none font-extralight md:text-[5.4vw]"
          initial="hidden"
          animate={state}
          variants={paren(1)}
        >
          )
        </motion.span>
      </div>

      {/* Contact + apply: quiet, above the wordmark on desktop, at the foot on mobile */}
      <motion.div
        className="absolute inset-x-0 bottom-[5vh] flex flex-col items-center gap-3 px-[7.5vw] text-[13px] font-light md:bottom-[calc(7.4vw+2vw)] md:flex-row md:justify-between md:px-[3.4vw] md:text-[clamp(12px,0.95vw,17px)]"
        initial="hidden"
        animate={state}
        variants={fade(0.9)}
      >
        <div className="flex items-baseline gap-5 md:gap-[1.6vw]">
          <a
            href={`mailto:${site.email}`}
            className="opacity-90 transition-opacity hover:opacity-100"
            data-cursor="Email"
          >
            {site.email}
          </a>
          {site.instagram && (
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="opacity-90 transition-opacity hover:opacity-100"
              data-cursor="Follow"
            >
              Instagram
            </a>
          )}
        </div>
        <Link
          href="/artist-form"
          className="group inline-flex items-baseline gap-1 opacity-90 transition-opacity hover:opacity-100"
          data-cursor="Apply"
        >
          <span
            aria-hidden
            className="ease-expo font-extralight transition-transform duration-500 group-hover:-translate-x-1"
          >
            (
          </span>
          Apply as an Artist
          <span
            aria-hidden
            className="ease-expo font-extralight transition-transform duration-500 group-hover:translate-x-1"
          >
            )
          </span>
        </Link>
      </motion.div>

      {/* BUTIK® — full bleed */}
      <div className="absolute inset-x-0 top-[62.7%] md:top-auto md:bottom-0">
        <Logo tone="white" bleed reveal="mount" play={ready} delay={0.2} title="" />
      </div>
    </main>
  );
}
