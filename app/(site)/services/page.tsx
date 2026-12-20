import type { Metadata } from "next";
import Image from "next/image";
import { Parens } from "@/components/brand/Parens";
import { Reveal } from "@/components/motion/Reveal";
import { RevealLines } from "@/components/motion/RevealLines";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";
import { gated, gatedMetadata } from "@/lib/gated";

export const metadata: Metadata = gatedMetadata({
  title: "Services",
  description: "Booking, artist management, brand & sync, events. What BUTIK® does.",
});

function ServicesPage() {
  return (
    <div className="pt-[calc(var(--header-h)+5rem)]">
      <header className="px-gutter mb-24 grid gap-8 md:mb-36 md:grid-cols-12 md:items-end">
        <RevealLines
          as="h1"
          trigger="mount"
          lines={["What we do"]}
          className="text-display-xl font-medium md:col-span-8"
        />
        <Reveal delay={0.2} className="md:col-span-4">
          <p className="text-lead text-mist">
            Four disciplines. One principle: <Parens className="text-paper">intention</Parens>.
          </p>
        </Reveal>
      </header>

      {services.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          aria-labelledby={`${s.slug}-title`}
          className="px-gutter border-mist/15 scroll-mt-24 border-t py-20 md:py-32"
        >
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            <div className={cn("md:col-span-6", i % 2 === 1 && "md:order-2 md:col-start-7")}>
              <p className="text-mist mb-6 text-sm">{s.index}</p>
              <RevealLines
                id={`${s.slug}-title`}
                lines={[s.title]}
                className="text-display-md font-medium"
              />
              <Reveal delay={0.1}>
                <p className="text-lead text-mist mt-8 max-w-[44ch]">{s.body}</p>
                <ul className="border-mist/15 mt-10 grid gap-3 border-t pt-6 sm:grid-cols-2">
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm">
                      <span aria-hidden className="text-signal">
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal className={cn("md:col-span-5", i % 2 === 1 ? "md:order-1" : "md:col-start-8")}>
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="px-gutter border-mist/15 border-t py-28 text-center md:py-40">
        <Reveal>
          <p className="text-display-md mx-auto max-w-[18ch] font-medium">
            Have a room, a brief or a date?
          </p>
          <div className="mt-12 flex justify-center">
            <Button href="/contact" cursor="Talk">
              Start a conversation
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export default gated(ServicesPage);
