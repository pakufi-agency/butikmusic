import type { Metadata } from "next";
import Image from "next/image";
import { Parens } from "@/components/brand/Parens";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { RevealLines } from "@/components/motion/RevealLines";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { site } from "@/content/site";
import { images } from "@/lib/images";
import { gated, gatedMetadata } from "@/lib/gated";

export const metadata: Metadata = gatedMetadata({
  title: "About",
  description: `${site.name} is a boutique music agency. ${site.tagline}.`,
});

const principles = [
  { title: "Fewer, better", body: "A small roster, so every artist gets real attention." },
  { title: "The long view", body: "Careers over moments. We plan in years, not posts." },
  { title: "Taste first", body: "Every room, partner and release has to fit the sound." },
];

// TODO(content): replace with the real team.
const team = [
  { name: "Name Surname", role: "Founder" },
  { name: "Name Surname", role: "Booking" },
  { name: "Name Surname", role: "Artist Management" },
];

function AboutPage() {
  return (
    <div className="pt-[calc(var(--header-h)+5rem)]">
      <header className="px-gutter mb-20 md:mb-32">
        <p className="eyebrow mb-8">About</p>
        <RevealLines
          as="h1"
          trigger="mount"
          lines={["A small agency", "with a clear ear."]}
          className="text-display-xl font-medium"
        />
      </header>

      <Reveal className="relative h-[70svh] min-h-[420px] overflow-hidden">
        <Image
          src={images.wash}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
      </Reveal>

      <section
        className="px-gutter grid gap-10 py-28 md:grid-cols-12 md:py-40"
        aria-labelledby="story-title"
      >
        <h2 id="story-title" className="eyebrow md:col-span-3">
          Story
        </h2>
        <Reveal className="flex flex-col gap-6 md:col-span-8">
          <p className="text-display-sm font-medium">
            BUTIK® started with one question: what if an agency cared as much about the sound as the
            schedule?
          </p>
          <p className="text-lead text-mist">
            We work with a handful of artists across electronic, live and songwriting. Booking,
            management, brand and sync — handled quietly, with care, and with the artist&apos;s long
            game in mind.
          </p>
        </Reveal>
      </section>

      <section
        className="px-gutter border-mist/15 border-t py-28 md:py-40"
        aria-labelledby="approach-title"
      >
        <h2 id="approach-title" className="text-display-md mb-16 font-medium">
          Sound with <Parens className="text-signal">intention</Parens>
        </h2>
        <RevealGroup className="grid gap-12 md:grid-cols-3">
          {principles.map((p, i) => (
            <RevealItem key={p.title} className="border-mist/15 border-t pt-6">
              <p className="text-mist mb-4 text-sm">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mb-3 text-2xl font-medium">{p.title}</h3>
              <p className="text-mist">{p.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section
        className="px-gutter border-mist/15 border-t py-28 md:py-40"
        aria-labelledby="team-title"
      >
        <h2 id="team-title" className="eyebrow mb-12">
          Team
        </h2>
        <RevealGroup className="bg-mist/15 grid gap-px sm:grid-cols-3">
          {team.map((m, i) => (
            <RevealItem key={i} className="bg-ink p-6 pb-16">
              <p className="text-xl font-medium">{m.name}</p>
              <p className="text-mist mt-1 text-sm">{m.role}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-20">
          <p className="eyebrow mb-5">Get in touch</p>
          <AnimatedLink href={`mailto:${site.email}`} className="text-display-sm font-medium">
            {site.email}
          </AnimatedLink>
        </Reveal>
      </section>
    </div>
  );
}

export default gated(AboutPage);
