import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EventCardGrid } from "@/components/events/EventCardGrid";
import { EventGallery } from "@/components/events/EventGallery";
import { EventTickets } from "@/components/events/EventTickets";
import { Reveal } from "@/components/motion/Reveal";
import { RevealLines } from "@/components/motion/RevealLines";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { getArtist } from "@/content/artists";
import { eventDate, events, getEvent } from "@/content/events";
import { gated } from "@/lib/gated";
import { isLiveSoon } from "@/lib/site-mode";

/** Every event page is fully static; unknown slugs are generated (as 404) on demand. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  "use cache";
  if (isLiveSoon) return {};
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return {};
  const d = eventDate(event);
  return {
    title: event.title,
    description: `${event.title} — ${d.long}, ${event.venue}, ${event.city}. ${event.summary}`,
    openGraph: {
      images: [{ url: event.cover.src, width: event.cover.width, height: event.cover.height }],
    },
  };
}

function EventPage({ params }: PageProps<"/events/[slug]">) {
  // Every slug is prerendered, so this boundary never shows its fallback to visitors.
  return (
    <Suspense fallback={<div className="min-h-[100svh]" />}>
      <EventView params={params} />
    </Suspense>
  );
}

async function EventView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const d = eventDate(event);
  const lineup = event.artists.map((s) => ({ slug: s, artist: getArtist(s) }));
  const others = events.filter((e) => e.slug !== event.slug);

  return (
    <article className="px-gutter pt-[calc(var(--header-h)+3rem)] pb-28 md:pb-40">
      <Link
        href="/events"
        className="text-mist hover:text-paper mb-10 inline-block text-sm transition-colors"
      >
        ← All events
      </Link>

      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7 md:pr-[4vw]">
          <p className="eyebrow mb-6">{d.long}</p>
          <RevealLines
            as="h1"
            trigger="mount"
            lines={[event.title]}
            className="text-display-lg font-medium"
          />

          <Reveal delay={0.2} className="mt-8">
            <p className="text-lead text-mist max-w-[48ch]">{event.summary}</p>
          </Reveal>

          <Reveal delay={0.3} className="mt-12">
            <dl className="border-mist/15 grid grid-cols-2 gap-y-6 border-t pt-8 text-sm sm:grid-cols-4">
              <Meta label="Date">
                {d.day} {d.month} {d.year}
              </Meta>
              <Meta label="Time">{event.time ?? "TBA"}</Meta>
              <Meta label="Venue">{event.venue}</Meta>
              <Meta label="City">
                {event.city}, {event.country}
              </Meta>
            </dl>
          </Reveal>

          <Reveal delay={0.35} className="mt-10">
            <p className="eyebrow mb-4">Lineup</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-2xl font-medium tracking-[-0.02em]">
              {lineup.map(({ slug, artist }) => (
                <li key={slug}>
                  {artist ? (
                    <AnimatedLink href={`/artists/${slug}`} cursor="Artist">
                      {artist.name}
                    </AnimatedLink>
                  ) : (
                    slug
                  )}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.4} className="mt-12">
            <EventTickets event={event} />
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden md:sticky md:top-[calc(var(--header-h)+1.5rem)]">
            <Image
              src={event.cover}
              alt={`${event.title}, ${event.city}`}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 768px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {event.gallery.length > 0 && (
        <section aria-labelledby="photos-title" className="mt-28 md:mt-40">
          <div className="mb-10 flex items-baseline justify-between">
            <h2 id="photos-title" className="text-display-md font-medium">
              From the night
            </h2>
            <p className="text-mist text-sm">{event.gallery.length} photos</p>
          </div>
          <EventGallery photos={event.gallery} title={event.title} />
        </section>
      )}

      <section aria-labelledby="more-title" className="mt-28 md:mt-40">
        <EventCardGrid
          events={others}
          limit={3}
          heading={
            <div className="mb-10 flex items-baseline justify-between">
              <h2 id="more-title" className="eyebrow">
                More events
              </h2>
              <AnimatedLink href="/events" className="text-sm">
                All events →
              </AnimatedLink>
            </div>
          }
        />
      </section>
    </article>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-mist mb-1.5 text-xs tracking-[0.18em] uppercase">{label}</dt>
      <dd className="text-base">{children}</dd>
    </div>
  );
}

export default gated(EventPage);
