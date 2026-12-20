import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { GrainOverlay } from "@/components/motion/GrainOverlay";
import { IntroLoader } from "@/components/motion/IntroLoader";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import { introBootScript } from "@/lib/intro";
import "lenis/dist/lenis.css";
import "./globals.css";

/** DM Sans variable — wght 100–1000, opsz 9–40 (applied automatically by font-size). */
const dmSans = localFont({
  src: [
    { path: "./fonts/DMSans-VariableFont_opsz,wght.ttf", weight: "100 1000", style: "normal" },
    {
      path: "./fonts/DMSans-Italic-VariableFont_opsz,wght.ttf",
      weight: "100 1000",
      style: "italic",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.descriptor}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.descriptor}`,
    description: site.description,
    url: site.url,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.descriptor}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={dmSans.variable} suppressHydrationWarning>
      <head>
        {/* Decides before first paint whether the intro plays (see lib/intro.ts). */}
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
        <noscript>
          <style>{`.intro-loader{display:none}`}</style>
        </noscript>
      </head>
      <body className="bg-ink text-paper min-h-screen">
        <a
          href="#main"
          className="bg-signal text-ink sr-only z-[120] rounded-full px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <IntroLoader />
          {children}
        </SmoothScroll>
        <GrainOverlay />
        <CustomCursor />
      </body>
    </html>
  );
}
