import type { Metadata } from "next";
import { Suspense } from "react";
import { ArtistsBrowser, ArtistsGrid } from "@/components/artists/ArtistsGrid";
import { Reveal } from "@/components/motion/Reveal";
import { RevealLines } from "@/components/motion/RevealLines";
import { artists } from "@/content/artists";
import { gated, gatedMetadata } from "@/lib/gated";

export const metadata: Metadata = gatedMetadata({
  title: "Artists",
  description: "The BUTIK® roster. A small circle of artists, booked and managed with intention.",
});

function ArtistsPage() {
  return (
    <div className="px-gutter pt-[calc(var(--header-h)+5rem)] pb-28 md:pb-40">
      <header className="mb-16 grid gap-8 md:mb-24 md:grid-cols-12 md:items-end">
        <RevealLines
          as="h1"
          trigger="mount"
          lines={["Roster"]}
          className="text-display-xl font-medium md:col-span-8"
        />
        <Reveal delay={0.2} className="md:col-span-4">
          <p className="text-lead text-mist">A small circle. Booked and managed with intention.</p>
          <p className="text-mist/70 mt-4 text-sm">{artists.length} artists</p>
        </Reveal>
      </header>

      {/* The prerendered HTML shows the full roster; ?genre= applies once the page hydrates. */}
      <Suspense fallback={<ArtistsGrid artists={artists} />}>
        <ArtistsBrowser artists={artists} />
      </Suspense>
    </div>
  );
}

export default gated(ArtistsPage);
