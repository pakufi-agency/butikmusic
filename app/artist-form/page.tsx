import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Parens } from "@/components/brand/Parens";
import { ArtistApplicationForm } from "@/components/forms/ArtistApplicationForm";
import { Reveal } from "@/components/motion/Reveal";
import { RevealLines } from "@/components/motion/RevealLines";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Apply as an Artist",
  description: "Send BUTIK® your music. We listen to everything.",
};

/**
 * Lives outside the (site) group so it stays reachable in live-soon mode.
 * Has its own minimal chrome for that reason.
 */
export default function ArtistFormPage() {
  return (
    <div className="min-h-screen">
      <header className="px-gutter flex h-[var(--nav-h)] items-center justify-between">
        <Link href="/" aria-label="BUTIK® — home" className="w-28 md:w-36" data-cursor="Home">
          <Logo tone="white" title="" />
        </Link>
        <p className="text-mist text-sm font-light">{site.tagline}</p>
      </header>

      <main
        id="main"
        className="px-gutter grid gap-16 pt-16 pb-28 md:grid-cols-12 md:gap-8 md:pt-24 md:pb-40"
      >
        <div className="md:col-span-5">
          <div className="md:sticky md:top-12">
            <p className="eyebrow mb-8">
              <Parens trigger="mount">Apply</Parens>
            </p>
            <RevealLines
              as="h1"
              trigger="mount"
              lines={["Apply as", "an artist."]}
              className="text-display-lg font-medium"
            />
            <Reveal delay={0.2} className="text-mist mt-10 flex max-w-[36ch] flex-col gap-4">
              <p className="text-lead">
                We work with a small roster. We listen to every application.
              </p>
              <p className="text-sm">
                Fields marked <span className="text-signal">*</span> are required. Questions:{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-paper underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
              </p>
            </Reveal>
          </div>
        </div>
        <Reveal delay={0.3} className="md:col-span-6 md:col-start-7">
          <ArtistApplicationForm />
        </Reveal>
      </main>
    </div>
  );
}
