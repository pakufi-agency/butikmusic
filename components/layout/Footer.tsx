import { Logo } from "@/components/brand/Logo";
import { Marquee } from "@/components/motion/Marquee";
import { AnimatedLink } from "@/components/ui/AnimatedLink";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-mist/10 bg-ink relative overflow-hidden border-t pt-6">
      <Marquee className="py-6" baseVelocity={-2}>
        <MarqueeItem />
      </Marquee>

      <div className="px-gutter grid gap-12 pt-16 pb-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="eyebrow mb-5">Say hello</p>
          <AnimatedLink
            href={`mailto:${site.email}`}
            className="text-display-sm font-medium"
            cursor="Email"
          >
            {site.email}
          </AnimatedLink>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow mb-5">Index</p>
          <ul className="flex flex-col gap-2.5">
            {[...site.nav, site.apply].map((item) => (
              <li key={item.href}>
                <AnimatedLink href={item.href}>{item.label}</AnimatedLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="eyebrow mb-5">Follow</p>
          <ul className="flex flex-col gap-2.5">
            {site.socials.map((s) => (
              <li key={s.label}>
                <AnimatedLink href={s.href} external>
                  {s.label}
                </AnimatedLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-gutter text-mist/70 flex flex-col gap-2 pb-6 text-xs md:flex-row md:items-center md:justify-between">
        <p>
          © {site.buildYear} {site.name} {site.descriptor}
        </p>
        <p>{site.tagline}</p>
      </div>

      <div className="translate-y-[6%]">
        <Logo tone="grey" bleed reveal="inView" title="" />
      </div>
    </footer>
  );
}

function MarqueeItem() {
  return (
    <>
      <span className="w-[clamp(10rem,22vw,22rem)] px-[2vw]">
        <Logo tone="white" title="" />
      </span>
      <span className="text-mist px-[2vw] text-[clamp(1.25rem,2.6vw,2.75rem)] font-extralight">
        ( {site.tagline} )
      </span>
    </>
  );
}
