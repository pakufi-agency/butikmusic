import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { RevealLines } from "@/components/motion/RevealLines";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { artists } from "@/content/artists";
import { site } from "@/content/site";
import { gated, gatedMetadata } from "@/lib/gated";

export const metadata: Metadata = gatedMetadata({
  title: "Contact",
  description: "Booking and general inquiries for BUTIK®.",
});

function ContactPage() {
  const artistOptions = artists.map((a) => ({ slug: a.slug, name: a.name }));

  return (
    <div className="px-gutter pt-[calc(var(--header-h)+5rem)] pb-28 md:pb-40">
      <div className="grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <p className="eyebrow mb-8">Contact</p>
          <RevealLines
            as="h1"
            trigger="mount"
            lines={["Let's talk."]}
            className="text-display-xl font-medium"
          />
          <Reveal delay={0.2} className="mt-10 flex flex-col gap-10">
            <p className="text-lead text-mist max-w-[34ch]">
              Bookings, partnerships, or just a hello. We read everything.
            </p>
            <div>
              <p className="eyebrow mb-4">Email</p>
              <AnimatedLink href={`mailto:${site.email}`} className="text-2xl font-medium">
                {site.email}
              </AnimatedLink>
            </div>
            <div>
              <p className="eyebrow mb-4">Follow</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <AnimatedLink href={s.href} external>
                      {s.label}
                    </AnimatedLink>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3} className="md:col-span-6 md:col-start-7">
          {/* The form reads ?artist= from the URL, so it renders after the static shell. */}
          <Suspense fallback={<div className="min-h-[36rem]" />}>
            <ContactForm artists={artistOptions} />
          </Suspense>
        </Reveal>
      </div>
    </div>
  );
}

export default gated(ContactPage);
