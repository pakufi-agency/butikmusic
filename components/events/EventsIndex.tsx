"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Parens } from "@/components/brand/Parens";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { FilterChips, type FilterOption } from "@/components/ui/FilterChips";
import { eventDate, lineupNames, splitEvents, ticketLabel, type BEvent } from "@/content/events";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";
import { useNow } from "@/lib/use-now";
import { EventCard } from "./EventCard";

type Filter = "all" | "upcoming" | "past";

export function EventsIndex({ events }: { events: BEvent[] }) {
  const now = useNow();
  const { upcoming, past } = splitEvents(events, now);
  const [filter, setFilter] = useState<Filter>("all");

  const upcomingSet = new Set(upcoming.map((e) => e.slug));
  const shown =
    filter === "upcoming" ? upcoming : filter === "past" ? past : [...upcoming, ...past];

  const filters: FilterOption<Filter>[] = [
    { id: "all", label: "All", count: upcoming.length + past.length },
    { id: "upcoming", label: "Upcoming", count: upcoming.length },
    { id: "past", label: "Past", count: past.length },
  ];

  return (
    <>
      <section aria-labelledby="upcoming-title">
        <div className="mb-8 flex items-baseline justify-between">
          <h2 id="upcoming-title" className="eyebrow">
            Upcoming
          </h2>
          <p className="text-mist text-sm">{upcoming.length} dates</p>
        </div>

        {upcoming.length > 0 ? (
          <ul className="border-mist/15 border-t">
            {upcoming.map((e) => (
              <UpcomingRow key={e.slug} event={e} />
            ))}
          </ul>
        ) : (
          <p className="text-lead text-mist border-mist/15 border-t py-10">
            New dates soon. Follow along on{" "}
            <AnimatedLink
              href={site.instagram}
              external
              className="text-paper"
            >
              Instagram
            </AnimatedLink>
            .
          </p>
        )}
      </section>

      <section aria-labelledby="gallery-title" className="mt-28 md:mt-40">
        <Reveal>
          <div className="mb-12 grid gap-8 md:grid-cols-12 md:items-end">
            <h2 id="gallery-title" className="text-display-lg font-medium md:col-span-7">
              Gallery
            </h2>
            <p className="text-lead text-mist md:col-span-5">
              The nights behind us and the ones <Parens>ahead</Parens>.
            </p>
          </div>
        </Reveal>

        <FilterChips
          label="Filter events"
          options={filters}
          value={filter}
          onChange={setFilter}
          className="mb-10"
        />

        <motion.ul layout className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((e) => (
              <motion.li
                key={e.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: ease.out }}
              >
                <EventCard event={e} upcoming={upcomingSet.has(e.slug)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </section>
    </>
  );
}

/** Index-style row, same language as the services list: a signal wash sweeps in on hover. */
function UpcomingRow({ event }: { event: BEvent }) {
  const d = eventDate(event);
  const lineup = lineupNames(event).join(" · ");
  const status = event.ticketStatus;

  return (
    <li className="border-mist/15 border-b">
      <Link
        href={`/events/${event.slug}`}
        data-cursor="View"
        className="group relative grid grid-cols-[4.5rem_1fr_auto] items-center gap-x-4 overflow-hidden py-6 md:grid-cols-[8rem_1.4fr_1fr_auto_2rem] md:gap-x-8 md:py-8"
      >
        <span
          aria-hidden
          className="bg-signal ease-expo absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 group-hover:scale-y-100"
        />

        <span className="group-hover:text-ink relative flex flex-col leading-none transition-colors duration-500">
          <span className="text-display-sm font-medium">{d.day}</span>
          <span className="text-mist group-hover:text-ink mt-2 text-xs tracking-[0.18em] uppercase transition-colors duration-500">
            {d.month}
            <span className="hidden md:inline"> · {d.weekday}</span>
          </span>
        </span>

        <span className="ease-expo group-hover:text-ink relative transition-[color,transform] duration-700 group-hover:translate-x-2">
          <span className="block text-xl font-medium tracking-[-0.02em] md:text-3xl">
            {event.title}
          </span>
          <span className="text-mist group-hover:text-ink mt-1 block text-sm transition-colors duration-500">
            {lineup}
          </span>
          {/* Venue folds under the title on small screens */}
          <span className="text-mist group-hover:text-ink mt-1 block text-sm transition-colors duration-500 md:hidden">
            {event.venue}, {event.city}
          </span>
        </span>

        <span className="text-mist group-hover:text-ink relative hidden transition-colors duration-500 md:block">
          {event.venue}
          <span className="block text-sm">
            {event.city}, {event.country}
            {event.time && ` · ${event.time}`}
          </span>
        </span>

        {status ? (
          <span
            className={cn(
              "relative justify-self-end rounded-full border px-3 py-1.5 text-xs tracking-[0.12em] whitespace-nowrap uppercase transition-colors duration-500",
              status === "sold-out"
                ? "border-mist/30 text-mist group-hover:border-ink/40 group-hover:text-ink"
                : "border-signal text-signal group-hover:border-ink group-hover:text-ink",
            )}
          >
            {ticketLabel[status]}
          </span>
        ) : (
          <span />
        )}

        <span
          aria-hidden
          className="ease-expo group-hover:text-ink relative hidden text-2xl transition-[color,transform] duration-700 group-hover:-rotate-45 md:block"
        >
          →
        </span>
      </Link>
    </li>
  );
}
