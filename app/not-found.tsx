import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[100svh] flex-col justify-between">
      <div className="px-gutter flex items-center justify-between pt-8 text-sm font-light">
        <p>{site.descriptor}</p>
        <p>{site.tagline}</p>
      </div>
      <div className="px-gutter flex flex-col items-center gap-8 text-center">
        <h1 className="text-display-md flex items-center gap-[0.3em] font-light">
          <span aria-hidden className="font-extralight">
            (
          </span>
          Not found
          <span aria-hidden className="font-extralight">
            )
          </span>
        </h1>
        <Link
          href="/"
          className="text-mist hover:text-signal text-sm underline-offset-4 hover:underline"
        >
          Back to BUTIK®
        </Link>
      </div>
      <Logo tone="grey" bleed title="" />
    </main>
  );
}
