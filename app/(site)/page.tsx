import Link from "next/link";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { Logo } from "@/components/brand/Logo";
import { Parens } from "@/components/brand/Parens";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { RevealLines } from "@/components/motion/RevealLines";
import { CtaBand } from "@/components/sections/CtaBand";
import { HomeHero } from "@/components/sections/HomeHero";
import { ServicesList } from "@/components/sections/ServicesList";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { featuredArtists } from "@/content/artists";
import { services } from "@/content/services";
import { gated } from "@/lib/gated";

function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Manifesto */}
      <section className="px-gutter py-28 md:py-44" aria-labelledby="manifesto-title">
        <p className="eyebrow mb-10">Manifesto</p>
        <h2 id="manifesto-title" className="sr-only">
          Sound with intention
        </h2>
        <Reveal>
          <p className="text-display-md max-w-[22ch] font-medium">
            We book, guide and build artists.{" "}
            <span className="text-mist">Fewer names. Better rooms.</span> Every move{" "}
            <Parens breathe className="text-signal">
              deliberate
            </Parens>
            .
          </p>
        </Reveal>
      </section>

      {/* Featured artists */}
      <section className="px-gutter pb-28 md:pb-40" aria-labelledby="featured-title">
        <div className="mb-12 flex items-end justify-between gap-6">
          <RevealLines
            id="featured-title"
            lines={["Roster"]}
            className="text-display-lg font-medium"
          />
          <AnimatedLink href="/artists" variant="swap" className="mb-3 text-sm">
            All artists →
          </AnimatedLink>
        </div>
        <RevealGroup className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featuredArtists.map((artist, i) => (
            <RevealItem key={artist.slug}>
              <ArtistCard artist={artist} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Services snapshot */}
      <section className="px-gutter pb-28 md:pb-40" aria-labelledby="services-title">
        <div className="mb-12 flex items-end justify-between gap-6">
          <RevealLines
            id="services-title"
            lines={["What we do"]}
            className="text-display-lg font-medium"
          />
          <AnimatedLink href="/services" variant="swap" className="mb-3 text-sm">
            Services →
          </AnimatedLink>
        </div>
        <ServicesList services={services} />
      </section>

      <Marquee className="border-mist/10 border-y py-8" baseVelocity={-3}>
        <span className="w-[clamp(12rem,30vw,30rem)] px-[2.5vw]">
          <Logo tone="red" title="" />
        </span>
        <Link
          href="/artist-form"
          tabIndex={-1}
          className="px-[2.5vw] text-[clamp(1.5rem,3.4vw,3.5rem)] font-extralight whitespace-nowrap"
        >
          ( Apply as an artist )
        </Link>
      </Marquee>

      <CtaBand />
    </>
  );
}

export default gated(HomePage);
