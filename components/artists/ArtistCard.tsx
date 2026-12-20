"use client";

import Image from "next/image";
import Link from "next/link";
import { Equalizer } from "@/components/sound/Equalizer";
import type { Artist } from "@/content/artists";
import { cn } from "@/lib/cn";
import { playPreview, stopPreview, togglePreview, useSound } from "@/lib/sound";

type ArtistCardProps = {
  artist: Artist;
  index?: number;
  className?: string;
  preload?: boolean;
};

/**
 * Image scales and grain thickens on hover; name and role rise in.
 * Touch devices (no hover) always show name and role.
 *
 * Artists with a `preview` play it on hover while sound is on (the ambient
 * ducks underneath); the ( ♪ ) button plays it on tap or keyboard and turns
 * sound on if needed.
 */
export function ArtistCard({ artist, index, className, preload }: ArtistCardProps) {
  const sound = useSound();
  const src = artist.preview;
  const playing = !!src && sound.current === src;

  return (
    <div
      className={cn("group relative", className)}
      onPointerEnter={(e) => {
        if (src && e.pointerType === "mouse") playPreview(src);
      }}
      onPointerLeave={(e) => {
        if (src && e.pointerType === "mouse") stopPreview(src);
      }}
    >
      <Link
        href={`/artists/${artist.slug}`}
        className="block"
        data-cursor={playing ? "Listening" : "View"}
        aria-label={`${artist.name}, ${artist.role}`}
      >
        <div className="bg-ink relative aspect-[3/4] overflow-hidden">
          <Image
            src={artist.image}
            alt=""
            fill
            placeholder="blur"
            preload={preload}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={cn(
              "ease-expo object-cover transition-transform duration-[1.2s] group-hover:scale-[1.06]",
              playing && "scale-[1.06]",
            )}
          />
          {/* Grain intensifies on hover */}
          <div
            aria-hidden
            className="grain-local absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-60"
          />
          <div
            aria-hidden
            className="from-ink/80 via-ink/0 to-ink/0 absolute inset-0 bg-gradient-to-t"
          />

          {index !== undefined && (
            <span className="text-paper/80 absolute top-4 left-4 text-xs tracking-[0.18em]">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 overflow-hidden p-5">
            <div className="ease-expo can-hover:translate-y-[120%] can-hover:group-hover:translate-y-0 can-hover:group-focus-within:translate-y-0 transition-transform duration-700">
              <p className="text-2xl font-medium tracking-[-0.02em] md:text-3xl">{artist.name}</p>
              <p className="text-mist mt-1 text-sm">
                {artist.role} · {artist.genres.join(", ")}
              </p>
            </div>
          </div>

          {/* Preview progress */}
          {src && (
            <span
              aria-hidden
              className="bg-signal absolute bottom-0 left-0 h-[2px] transition-[width] duration-150 ease-linear"
              style={{ width: playing ? `${sound.progress * 100}%` : "0%" }}
            />
          )}
        </div>
        {/* Always-visible caption for hover devices, so the grid scans without hovering. */}
        <div className="can-hover:flex mt-3 hidden items-baseline justify-between text-sm">
          <span>{artist.name}</span>
          <span className="text-mist">{artist.basedIn}</span>
        </div>
      </Link>

      {src && (
        <button
          type="button"
          onClick={() => void togglePreview(src)}
          aria-pressed={playing}
          aria-label={`${artist.name} preview`}
          data-cursor={playing ? "Stop" : "Play"}
          className={cn(
            "absolute top-3 right-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.7rem] tracking-[0.14em] uppercase backdrop-blur-sm transition-colors duration-500",
            playing ? "bg-signal text-ink" : "bg-ink/40 text-paper hover:bg-ink/70",
          )}
        >
          {playing ? <Equalizer on /> : <span aria-hidden>♪</span>}
          {playing ? "Playing" : "Preview"}
        </button>
      )}
    </div>
  );
}
