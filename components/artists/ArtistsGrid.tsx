"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { FilterChips, type FilterOption } from "@/components/ui/FilterChips";
import { genreKey, type Artist } from "@/content/artists";
import { ease } from "@/lib/motion";
import { ArtistCard } from "./ArtistCard";

const ALL = "all";

/** Genres across the roster, most common first. */
function genreOptions(artists: Artist[]): FilterOption<string>[] {
  const counts = new Map<string, { label: string; count: number }>();
  for (const a of artists) {
    for (const g of a.genres) {
      const k = genreKey(g);
      const hit = counts.get(k);
      counts.set(k, { label: hit?.label ?? g, count: (hit?.count ?? 0) + 1 });
    }
  }
  const list = [...counts.entries()]
    .sort((a, b) => b[1].count - a[1].count || a[1].label.localeCompare(b[1].label))
    .map(([id, { label, count }]) => ({ id, label, count }));
  return [{ id: ALL, label: "All", count: artists.length }, ...list];
}

/** Reads ?genre= so a genre tag elsewhere can link to a filtered roster. */
export function ArtistsBrowser({ artists }: { artists: Artist[] }) {
  const genre = useSearchParams().get("genre");
  return <ArtistsGrid artists={artists} initialGenre={genre ?? ALL} />;
}

export function ArtistsGrid({
  artists,
  initialGenre = ALL,
}: {
  artists: Artist[];
  initialGenre?: string;
}) {
  const options = genreOptions(artists);
  const [genre, setGenre] = useState(
    options.some((o) => o.id === initialGenre) ? initialGenre : ALL,
  );

  const shown =
    genre === ALL ? artists : artists.filter((a) => a.genres.some((g) => genreKey(g) === genre));

  const choose = (next: string) => {
    setGenre(next);
    // Keep the URL shareable without a navigation or scroll jump.
    const url = new URL(window.location.href);
    if (next === ALL) url.searchParams.delete("genre");
    else url.searchParams.set("genre", next);
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      <FilterChips
        label="Filter artists by genre"
        options={options}
        value={genre}
        onChange={choose}
        scrollOnMobile
        className="mb-12"
      />

      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "artist" : "artists"} shown
      </p>

      <motion.ul layout className="grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((artist, i) => (
            <motion.li
              key={artist.slug}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: ease.out }}
            >
              <ArtistCard artist={artist} index={artists.indexOf(artist)} preload={i < 3} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
