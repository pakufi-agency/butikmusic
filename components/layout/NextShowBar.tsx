"use client";

import Link from "next/link";
import { daysUntil, eventDate, events, lineupNames, splitEvents, type BEvent } from "@/content/events";
import { useNow } from "@/lib/use-now";

function when(days: number) {
  if (days === 0) return "Tonight";
  if (days === 1) return "Tomorrow";
  return `In ${days} days`;
}

/**
 * Thin bar under the nav: the next show, counting down.
 * Reads content/events.ts, so it moves on by itself once a show has happened.
 */
export function NextShowBar() {
  const now = useNow();
  const next = splitEvents(events, now).upcoming[0];

  return (
    <div className="border-mist/10 px-gutter flex h-[var(--ticker-h)] items-center border-t text-[0.7rem] tracking-[0.16em] uppercase">
      {next ? <Next event={next} days={daysUntil(next, now)} /> : <None />}
    </div>
  );
}

function Next({ event, days }: { event: BEvent; days: number }) {
  const d = eventDate(event);
  const lineup = lineupNames(event).join(", ");
  const soon = days <= 1;
  return (
    <Link
      href={`/events/${event.slug}`}
      data-cursor="View"
      className="group text-mist hover:text-paper flex w-full min-w-0 items-center gap-3 transition-colors duration-500"
      aria-label={`Next show: ${event.title}, ${lineup}, ${d.long}, ${event.venue}, ${event.city}. ${when(days)}.`}
    >
      <span aria-hidden className="relative flex h-1.5 w-1.5 shrink-0">
        <span className="bg-signal absolute inset-0 animate-ping rounded-full opacity-70 motion-reduce:animate-none" />
        <span className="bg-signal relative h-1.5 w-1.5 rounded-full" />
      </span>
      <span className="text-paper shrink-0">
        Next<span className="hidden sm:inline"> show</span>
      </span>
      <span aria-hidden className="shrink-0 opacity-40">
        /
      </span>
      <span className="shrink-0">
        {d.day} {d.month}
      </span>
      <span className="truncate">
        <span className="text-paper tracking-normal normal-case">{event.title}</span>
        <span className="hidden sm:inline">
          {" "}
          · {event.venue}, {event.city}
        </span>
      </span>
      <span className={soon ? "text-signal ml-auto shrink-0" : "ml-auto shrink-0"}>
        {when(days)}
        <span
          aria-hidden
          className="ease-expo ml-2 inline-block transition-transform duration-500 group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}

function None() {
  return (
    <Link href="/events" className="text-mist hover:text-paper transition-colors duration-500">
      New dates soon <span aria-hidden>→</span>
    </Link>
  );
}
