"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";
import type { GalleryPhoto } from "@/content/events";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";

/**
 * Photo grid with a full-screen lightbox.
 * Keyboard: ← → to move, Esc to close. Touch: swipe sideways.
 */
export function EventGallery({ photos, title }: { photos: GalleryPhoto[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-5">
        {photos.map((p, i) => (
          <li key={i} className={cn(tileSpan(i, photos.length))}>
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              onClick={() => setOpen(i)}
              data-cursor="Open"
              aria-label={`Open photo ${i + 1} of ${photos.length}: ${p.alt}`}
              className="group bg-ink relative block h-full w-full overflow-hidden"
            >
              <span className={cn("relative block", tileAspect(i))}>
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 50vw, 50vw"
                  className="ease-expo object-cover transition-transform duration-[1.2s] group-hover:scale-[1.05]"
                />
              </span>
              <span
                aria-hidden
                className="text-paper/85 absolute bottom-3 left-3 text-xs tracking-[0.18em]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <Lightbox
            photos={photos}
            title={title}
            index={open}
            onIndex={setOpen}
            onClose={() => {
              const at = open;
              setOpen(null);
              triggers.current[at]?.focus();
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

/* Editorial rhythm on desktop: a wide frame beside a tall one, then pairs. */
function tileSpan(i: number, n: number) {
  if (n <= 2) return "col-span-1 md:col-span-6";
  const k = i % 6;
  if (k === 0) return "col-span-2 md:col-span-8";
  if (k === 1) return "col-span-1 md:col-span-4";
  if (k === 2 || k === 3) return "col-span-1 md:col-span-6";
  return "col-span-1 md:col-span-6";
}
function tileAspect(i: number) {
  const k = i % 6;
  if (k === 0) return "aspect-[4/3] md:aspect-[16/10]";
  if (k === 1) return "aspect-[4/5] md:h-full md:aspect-auto";
  return "aspect-[4/5] md:aspect-[4/3]";
}

function Lightbox({
  photos,
  title,
  index,
  onIndex,
  onClose,
}: {
  photos: GalleryPhoto[];
  title: string;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [dir, setDir] = useState(0);
  const n = photos.length;
  const photo = photos[index];

  const go = useCallback(
    (step: number) => {
      setDir(step);
      onIndex((index + step + n) % n);
    },
    [index, n, onIndex],
  );

  useEffect(() => {
    const html = document.documentElement;
    lenis?.stop();
    html.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      lenis?.start();
      html.style.overflow = "";
    };
  }, [lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${title}, photos`}
      data-lenis-prevent
      className="bg-ink/95 fixed inset-0 z-[90] flex flex-col backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: ease.out }}
    >
      <div className="px-gutter flex items-center justify-between py-5 text-sm">
        <p className="text-mist">
          {title} <span className="text-paper ml-3">{String(index + 1).padStart(2, "0")}</span> /{" "}
          {String(n).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          data-cursor="Close"
          className="hover:text-signal tracking-[0.04em] transition-colors"
        >
          ( Close )
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            className="absolute inset-0 px-4 md:px-24"
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 80 }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -80 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: ease.out }}
            drag={n > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
          >
            <div className="relative h-full w-full">
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                placeholder="blur"
                sizes="100vw"
                className="pointer-events-none object-contain select-none"
                draggable={false}
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              data-cursor="Prev"
              className="hover:text-signal absolute top-1/2 left-3 hidden -translate-y-1/2 p-4 text-3xl transition-colors md:block"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              data-cursor="Next"
              className="hover:text-signal absolute top-1/2 right-3 hidden -translate-y-1/2 p-4 text-3xl transition-colors md:block"
            >
              →
            </button>
          </>
        )}
      </div>

      <p className="px-gutter text-mist py-5 text-sm" aria-live="polite">
        {photo.alt}
      </p>
    </motion.div>
  );
}
