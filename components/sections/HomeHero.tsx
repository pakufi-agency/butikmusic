"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Logo } from "@/components/brand/Logo";
import { RevealLines } from "@/components/motion/RevealLines";
import { site } from "@/content/site";
import { useIntroDone } from "@/lib/intro";
import { images } from "@/lib/images";

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Scroll-bound values move with the page even under MotionConfig's
  // reducedMotion, so the parallax is switched off here explicitly.
  const still = useReducedMotion();
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, still ? 1 : 0]);

  return (
    <section ref={ref} className="relative flex h-[100svh] min-h-[620px] flex-col overflow-hidden">
      <motion.div className="absolute inset-0 -bottom-[18%]" style={{ y: imageY }}>
        <Image
          src={images.silhouette}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
        <div className="from-ink/30 to-ink/70 absolute inset-0 bg-gradient-to-b via-transparent" />
      </motion.div>

      <motion.div
        className="px-gutter relative flex flex-1 flex-col justify-between pt-[calc(var(--header-h)+1.5rem)]"
        style={{ opacity: contentOpacity }}
      >
        <div className="flex justify-between text-sm font-light md:text-base">
          <p>{site.descriptor}</p>
          <p>{site.tagline}</p>
        </div>

        <RevealLines
          as="h1"
          trigger="mount"
          play={ready}
          delay={0.3}
          lines={["A boutique agency", "for artists who move", "with intention."]}
          className="text-display-lg max-w-[14ch] font-medium md:max-w-none"
        />

        <motion.p
          className="text-paper/80 mb-[2vw] flex items-center gap-2 self-end text-xs tracking-[0.18em] uppercase"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <span aria-hidden className="font-extralight">
            (
          </span>
          Scroll
          <motion.span
            aria-hidden
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            ↓
          </motion.span>
          <span aria-hidden className="font-extralight">
            )
          </span>
        </motion.p>
      </motion.div>

      <div className="relative">
        <Logo tone="white" bleed reveal="mount" play={ready} delay={0.5} title="" />
      </div>
    </section>
  );
}
