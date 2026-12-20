import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Parens } from "@/components/brand/Parens";
import { EventCardGrid } from "@/components/events/EventCardGrid";
import { Reveal } from "@/components/motion/Reveal";
import { RevealLines } from "@/components/motion/RevealLines";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Button } from "@/components/ui/Button";
import { artists, genreKey, getArtist, type Artist } from "@/content/artists";
import { eventsForArtist } from "@/content/events";
import { gated } from "@/lib/gated";
import { isLiveSoon } from "@/lib/site-mode";

/** Every artist page is fully static; unknown slugs are generated (as 404) on demand. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return artists.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/artists/[slug]">): Promise<Metadata> {
  "use cache";
  if (isLiveSoon) return {};
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) return {};
  return {
    title: artist.name,
    description: `${artist.name} — ${artist.role}. ${artist.summary}`,
    openGraph: {
      images: [{ url: artist.image.src, width: artist.image.width, height: artist.image.height }],
    },
  };
}

function ArtistPage({ params }: PageProps<"/artists/[slug]">) {
  // Every slug is prerendered, so this boundary never shows its fallback to visitors.
  return (
    <Suspense fallback={<div className="min-h-[100svh]" />}>
      <ArtistView params={params} />
    </Suspense>
  );
}

async function ArtistView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) notFound();

  return (
    <article className="px-gutter pt-[calc(var(--header-h)+3rem)] pb-28 md:pb-40">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden md:sticky md:top-[calc(var(--header-h)+1.5rem)]">
            <Image
              src={artist.image}
              alt={`${artist.name}, portrait`}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 768px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-7 md:pl-[4vw]">
          <p className="eyebrow mb-6">
            {artist.role} · {artist.basedIn}
          </p>
          <RevealLines
            as="h1"
            trigger="mount"
            lines={[artist.name]}
            className="text-display-lg font-medium"
          />

          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-2">
            {artist.genres.map((g) => (
              <Link
                key={g}
                href={`/artists?genre=${genreKey(g)}`}
                data-cursor="Filter"
                aria-label={`More ${g} artists`}
                className="border-mist/30 text-mist hover:border-paper hover:text-paper rounded-full border px-3.5 py-1.5 text-xs transition-colors duration-500"
              >
                {g}
              </Link>
            ))}
          </Reveal>

          <Reveal delay={0.3} className="mt-14 flex max-w-[60ch] flex-col gap-5">
            <p className="text-display-sm font-medium">{artist.bio[0]}</p>
            {artist.bio.slice(1).map((p) => (
              <p key={p} className="text-lead text-mist">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal className="mt-14">
            <Button href={`/contact?artist=${artist.slug}`} cursor="Book">
              Book {artist.name}
            </Button>
          </Reveal>

          <section aria-labelledby="listen-title" className="mt-24">
            <h2 id="listen-title" className="eyebrow mb-6">
              Listen
            </h2>
            <div className="grid gap-4">
              {artist.embeds.map((e) => (
                <Embed key={e.platform} artist={artist} embed={e} />
              ))}
            </div>
          </section>

          {artist.highlights && artist.highlights.length > 0 && (
            <section aria-labelledby="played-title" className="mt-24">
              <h2 id="played-title" className="eyebrow mb-6">
                Played
              </h2>
              <ul className="border-mist/15 border-t">
                {artist.highlights.map((h) => {
                  const [where, ...rest] = h.split(" — ");
                  return (
                    <li
                      key={h}
                      className="border-mist/15 flex flex-col gap-1 border-b py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <span className="text-lg font-medium tracking-[-0.01em]">{where}</span>
                      {rest.length > 0 && (
                        <span className="text-mist text-sm sm:text-right">{rest.join(" — ")}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Upcoming shows only; the section disappears when there are none. */}
          <section aria-labelledby="shows-title" className="mt-24 empty:hidden">
            <EventCardGrid
              events={eventsForArtist(artist.slug)}
              upcomingOnly
              limit={4}
              gridClassName="grid gap-5 sm:grid-cols-2"
              heading={
                <div className="mb-6 flex items-baseline justify-between">
                  <h2 id="shows-title" className="eyebrow">
                    Upcoming shows
                  </h2>
                  <AnimatedLink href="/events" className="text-sm">
                    All events →
                  </AnimatedLink>
                </div>
              }
            />
          </section>

          {artist.press.length > 0 && (
            <section aria-labelledby="press-title" className="mt-24">
              <h2 id="press-title" className="eyebrow mb-6">
                Press
              </h2>
              <ul className="flex flex-col gap-8">
                {artist.press.map((p) => (
                  <li key={p.quote}>
                    <Reveal>
                      <blockquote className="text-display-sm font-medium">
                        <Parens>{p.quote}</Parens>
                      </blockquote>
                      <p className="text-mist mt-3 text-sm">— {p.source}</p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="follow-title" className="mt-24">
            <h2 id="follow-title" className="eyebrow mb-6">
              Follow
            </h2>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
              {artist.socials.map((s) => (
                <li key={s.label}>
                  <AnimatedLink href={s.href} external>
                    {s.label} ↗
                  </AnimatedLink>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}

function Embed({ artist, embed }: { artist: Artist; embed: Artist["embeds"][number] }) {
  if (embed.url) {
    return (
      <iframe
        src={embed.url}
        title={`${artist.name} on ${embed.platform}`}
        loading="lazy"
        className="h-[352px] w-full rounded-xl border-0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
    );
  }
  // TODO(content): add embed URLs in content/artists.ts.
  return (
    <div className="border-mist/25 text-mist flex h-40 items-center justify-between rounded-xl border border-dashed px-6">
      <span>{embed.platform}</span>
      <span className="text-xs tracking-[0.18em] uppercase">Embed placeholder</span>
    </div>
  );
}

export default gated(ArtistPage);
