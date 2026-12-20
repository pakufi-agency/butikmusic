import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { isLiveSoon } from "@/lib/site-mode";

/**
 * Every marketing route lives in this group. In live-soon mode each page
 * renders the holding page instead (see lib/gated.tsx) and the chrome is
 * left out. /artist-form sits outside the group and stays reachable.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  if (isLiveSoon) return <div id="main">{children}</div>;

  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
