import { Parens } from "@/components/brand/Parens";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export function CtaBand() {
  return (
    <section className="px-gutter py-28 md:py-40" aria-labelledby="cta-title">
      <Reveal>
        <p className="eyebrow mb-8">Next</p>
        <h2 id="cta-title" className="text-display-lg max-w-[16ch] font-medium">
          Make something <Parens className="text-signal">worth</Parens> hearing.
        </h2>
      </Reveal>
      <Reveal delay={0.15} className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button href="/artist-form" cursor="Apply">
          Apply as an artist
        </Button>
        <Button href="/contact" variant="outline" cursor="Book">
          Book an artist
        </Button>
        <AnimatedLink href={`mailto:${site.email}`} className="text-mist mt-4 sm:mt-0 sm:ml-6">
          {site.email}
        </AnimatedLink>
      </Reveal>
    </section>
  );
}
