import "server-only";
import type { Application } from "./schemas";

/**
 * Optional: save artist applications to the "Artist Applications" Notion
 * database — the same integration the old Netlify form used.
 * Active only when NOTION_TOKEN and the database id are set. Property names match that database.
 */
const NOTION_VERSION = "2022-06-28";

const text = (v?: string) =>
  v ? { rich_text: [{ text: { content: v.slice(0, 2000) } }] } : undefined;
const url = (v?: string) => (v ? { url: v } : undefined);

const databaseId = () => process.env.NOTION_DATABASE_ID || process.env.DB_ID;

export function notionEnabled(): boolean {
  return Boolean(process.env.NOTION_TOKEN && databaseId());
}

export async function saveApplicationToNotion(a: Application): Promise<void> {
  const token = process.env.NOTION_TOKEN;
  const database = databaseId();
  if (!token || !database) throw new Error("Notion is not configured");

  const linkFor = (p: Application["links"][number]["platform"]) =>
    a.links.find((l) => l.platform === p)?.url;
  const otherLinks = a.links.filter((l) => l.platform === "Other").map((l) => l.url);
  const genres = a.genres
    ? a.genres
        .split(",")
        .map((g) => g.trim())
        .filter(Boolean)
        .slice(0, 10)
    : [];

  const raw: Record<string, unknown> = {
    "Artist Name": { title: [{ text: { content: a.artistName.slice(0, 2000) } }] },
    Status: { select: { name: "New" } },
    "Full Name": text(a.contactName),
    Email: { email: a.email },
    Phone: a.phone ? { phone_number: a.phone } : undefined,
    "Current Location": text(a.basedIn),
    Genres: genres.length ? { multi_select: genres.map((name) => ({ name })) } : undefined,
    Bio: text(a.bio),
    Spotify: url(linkFor("Spotify")),
    Instagram: url(linkFor("Instagram")),
    SoundCloud: url(linkFor("SoundCloud")),
    Website: url(linkFor("Website")),
    "Press Kit": url(a.pressKit || undefined),
    Additional: text(otherLinks.length ? `Other links: ${otherLinks.join(" ")}` : undefined),
    "Submitted At": { date: { start: new Date().toISOString().slice(0, 10) } },
  };
  const properties = Object.fromEntries(Object.entries(raw).filter(([, v]) => v !== undefined));

  const res = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Notion-Version": NOTION_VERSION,
    },
    body: JSON.stringify({ parent: { database_id: database }, properties }),
  });
  if (!res.ok) {
    throw new Error(`Notion rejected the submission (${res.status}): ${await res.text()}`);
  }
}
