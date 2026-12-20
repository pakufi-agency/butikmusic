"use client";

import { Button } from "@/components/ui/Button";
import { isUpcoming, ticketLabel, type BEvent } from "@/content/events";
import { useNow } from "@/lib/use-now";

/** Ticket call-to-action for upcoming shows; a quiet note once the night is over. */
export function EventTickets({ event }: { event: BEvent }) {
  const now = useNow();

  if (!isUpcoming(event, now)) {
    return (
      <p className="text-mist text-sm tracking-[0.18em] uppercase">
        This night has passed{event.gallery.length > 0 && " · photos below"}
      </p>
    );
  }

  const status = event.ticketStatus;
  if (status === "on-sale" && event.ticketUrl) {
    return (
      <Button href={event.ticketUrl} external cursor="Tickets">
        Get tickets ↗
      </Button>
    );
  }
  return (
    <span className="border-mist/30 text-mist inline-flex rounded-full border px-6 py-3 text-sm tracking-[0.04em]">
      {status ? ticketLabel[status] : "Details soon"}
    </span>
  );
}
