import Image from "next/image";
import Link from "next/link";
import { eventDate, lineupNames, type BEvent } from "@/content/events";
import { cn } from "@/lib/cn";

type EventCardProps = {
  event: BEvent;
  upcoming: boolean;
  className?: string;
  preload?: boolean;
};

/** Gallery tile: cover, date, title. Upcoming shows carry a signal badge; past ones a photo count. */
export function EventCard({ event, upcoming, className, preload }: EventCardProps) {
  const d = eventDate(event);
  const lineup = lineupNames(event).join(", ");
  const photos = event.gallery.length;

  return (
    <Link
      href={`/events/${event.slug}`}
      className={cn("group block", className)}
      data-cursor={upcoming ? "View" : "Photos"}
      aria-label={`${event.title}, ${d.long}, ${event.city}${upcoming ? "" : `, ${photos} photos`}`}
    >
      <div className="bg-ink relative aspect-[4/5] overflow-hidden">
        <Image
          src={event.cover}
          alt=""
          fill
          placeholder="blur"
          preload={preload}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={cn(
            "ease-expo object-cover transition-[transform,filter] duration-[1.2s] group-hover:scale-[1.06]",
            !upcoming && "grayscale-[0.35] group-hover:grayscale-0",
          )}
        />
        <div
          aria-hidden
          className="grain-local absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-60"
        />
        <div
          aria-hidden
          className="from-ink/85 via-ink/10 to-ink/30 absolute inset-0 bg-gradient-to-t"
        />

        <div className="absolute inset-x-4 top-4 flex items-start justify-between text-xs tracking-[0.18em] uppercase">
          <span className="text-paper/85">
            {d.day} {d.month} {d.year}
          </span>
          {upcoming ? (
            <span className="bg-signal text-ink rounded-full px-2.5 py-1 font-medium">
              Upcoming
            </span>
          ) : (
            photos > 0 && <span className="text-paper/85">{photos} photos</span>
          )}
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-2xl font-medium tracking-[-0.02em] md:text-3xl">{event.title}</p>
          <p className="text-mist mt-1 text-sm">
            {lineup} · {event.city}
          </p>
        </div>
      </div>
    </Link>
  );
}
