import type { Metadata } from "next";
import { EventsIndex } from "@/components/events/EventsIndex";
import { Reveal } from "@/components/motion/Reveal";
import { RevealLines } from "@/components/motion/RevealLines";
import { CtaBand } from "@/components/sections/CtaBand";
import { events } from "@/content/events";
import { site } from "@/content/site";
import { gated, gatedMetadata } from "@/lib/gated";

export const metadata: Metadata = gatedMetadata({
  title: "Events",
  description:
    `Where the ${site.name} roster plays next, and photos from the nights behind us. ${site.tagline}.`,
});

function EventsPage() {
  return (
    <>
      <div className="px-gutter pt-[calc(var(--header-h)+5rem)] pb-28 md:pb-40">
        <header className="mb-16 grid gap-8 md:mb-24 md:grid-cols-12 md:items-end">
          <RevealLines
            as="h1"
            trigger="mount"
            lines={["Events"]}
            className="text-display-xl font-medium md:col-span-8"
          />
          <Reveal delay={0.2} className="md:col-span-4">
            <p className="text-lead text-mist">
              Where the roster plays next, and the nights we keep.
            </p>
          </Reveal>
        </header>

        <EventsIndex events={events} />
      </div>
      <CtaBand />
    </>
  );
}

export default gated(EventsPage);
