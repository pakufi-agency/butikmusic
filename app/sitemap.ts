import type { MetadataRoute } from "next";
import { artists } from "@/content/artists";
import { events } from "@/content/events";
import { site } from "@/content/site";
import { isLiveSoon } from "@/lib/site-mode";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  if (isLiveSoon) {
    return [{ url: url("/") }, { url: url("/artist-form") }];
  }
  return [
    { url: url("/"), priority: 1 },
    { url: url("/artists") },
    ...artists.map((a) => ({ url: url(`/artists/${a.slug}`) })),
    { url: url("/events") },
    ...events.map((e) => ({ url: url(`/events/${e.slug}`) })),
    { url: url("/services") },
    { url: url("/about") },
    { url: url("/contact") },
    { url: url("/artist-form") },
  ];
}
