"use client";

import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { isUpcoming, splitEvents, type BEvent } from "@/content/events";
import { useNow } from "@/lib/use-now";
import { EventCard } from "./EventCard";

type Props = {
  events: BEvent[];
  /** Upcoming first (soonest), then past (latest first). */
  limit?: number;
  /** Only upcoming shows; renders nothing if there are none. */
  upcomingOnly?: boolean;
  heading?: React.ReactNode;
  gridClassName?: string;
};

/** A row of event cards whose upcoming/past badges follow the visitor's clock. */
export function EventCardGrid({ events, limit, upcomingOnly, heading, gridClassName }: Props) {
  const now = useNow();
  const { upcoming, past } = splitEvents(events, now);
  const list = (upcomingOnly ? upcoming : [...upcoming, ...past]).slice(0, limit);
  if (list.length === 0) return null;

  return (
    <>
      {heading}
      <RevealGroup
        className={gridClassName ?? "grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"}
      >
        {list.map((e) => (
          <RevealItem key={e.slug}>
            <EventCard event={e} upcoming={isUpcoming(e, now)} />
          </RevealItem>
        ))}
      </RevealGroup>
    </>
  );
}
