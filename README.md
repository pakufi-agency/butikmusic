# BUTIK® — Music Agency website

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Lenis.
Holding page first, full site behind one flag.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev            # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`, `npm run format`.

Node 20+. The project uses Next.js 16 with Cache Components; its docs ship in
`node_modules/next/dist/docs/` (see `AGENTS.md`).

## Environment variables

| Variable                    | Purpose                                                                     |
| --------------------------- | --------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_MODE`     | `live-soon` (default) or `full`. Read at **build** time.                    |
| `MAIL_TRANSPORT`            | `console` (default stub: logs submissions). See "Email" below.              |
| `MAIL_TO`                   | Where submissions go. Default `info@butikmusic.com`.                        |
| `MAIL_FROM`, `MAIL_API_KEY` | For the real transport once it's wired up.                                  |
| `NOTION_TOKEN`              | Optional. When set, artist applications are also saved to Notion.           |
| `NOTION_DATABASE_ID`        | Notion "Artist Applications" database id (`DB_ID`, the old form's name, also works). |

Never commit `.env.local`.

## Live Soon ↔ full site

- `NEXT_PUBLIC_SITE_MODE=live-soon`: every marketing route (`/`, `/artists`, `/services`, …) renders the
  holding page. `/artist-form` stays live so artists can still apply.
- `NEXT_PUBLIC_SITE_MODE=full`: the whole site.

To flip: change the variable in Netlify (Site configuration → Environment variables) and **redeploy**.
It is inlined at build time, so a redeploy is required.

How it works: pages in `app/(site)/` are wrapped with `gated()` (`lib/gated.tsx`); `/artist-form` lives
outside that group.

## Forms & email

- `/artist-form` → `POST /api/apply`, `/contact` → `POST /api/contact`.
- Zod schemas are shared by client and server (`lib/schemas.ts`).
- Spam: hidden honeypot field + in-memory rate limit (5 per 10 min per IP and per form; per instance on
  serverless — swap `lib/rate-limit.ts` for a shared store such as Upstash for real guarantees).
  The visitor's IP comes from Netlify's own `x-nf-client-connection-ip` header, which clients can't forge.
- In production the stub mailer logs only that a message arrived, never its contents (no personal data
  in hosting logs).

**Email is a stub.** `lib/mail.ts` only logs messages (`MAIL_TRANSPORT=console`). To send for real, add a
provider branch there (Resend, Postmark, SES, SMTP…) and set `MAIL_TRANSPORT`, `MAIL_API_KEY`, `MAIL_FROM`.

In production, a submission that reaches no real destination returns an error (503) instead of a fake
"sent", so nobody's application disappears into a log. Artist applications count as delivered when
Notion is configured, so the holding page can launch with Notion alone, like the old form.

## Content

Typed data files, shaped so they can later come from a CMS:

- `content/artists.ts` — roster: Rea is real; the other five are **placeholders**, replace before launch
- `content/events.ts` — shows and photo galleries (**placeholder events**, replace before launch)
- `content/services.ts` — services
- `content/site.ts` — email, nav, socials (**socials are placeholders**)

### Add an artist

1. Add the photo to `public/images/` and import it in `lib/images.ts` (or import it in the content file).
2. Add an entry to `artists` in `content/artists.ts` with a unique `slug`.
3. Optional: `featured: true` to show it on the home page; add embed URLs (Spotify / SoundCloud /
   YouTube embed links) to replace the placeholders.

The page `/artists/<slug>` is generated at build time.

### Artist photos in the BUTIK style

Press photos are turned into the brand look (double exposure, horizontal pan blur, the
orange palette sampled from the brand images, film grain) by `scripts/butik-grade.py`. A
shot on a plain studio backdrop works best. It has two looks: a portrait where the face shows
through the orange glow with a motion echo behind the head (used for Rea), and a full
silhouette like `butik-04`. The exact commands are at the top of the script; save the result
in `public/images/artists/`.

### Audio previews

Give an artist `preview: "/audio/previews/<slug>.mp3"` (about 20 seconds, 128 kbps) and
their card plays it on hover while sound is on; a ( ♪ Preview ) button on the card does the
same on phones and for keyboard users. Rea's preview is cut from a video in her press kit.

### Add an event

1. Add an entry to `events` in `content/events.ts`: unique `slug`, `date` (`YYYY-MM-DD`), venue,
   city, `artists` (artist slugs), a `cover` image, and `ticketUrl` + `ticketStatus`
   (`on-sale`, `sold-out`, `free` or `soon`).
2. After the show, add photos to its `gallery` (import them like any other image).

You never mark an event as past by hand: `/events` sorts each show into **Upcoming** or the
**Past** archive from its date, using the visitor's clock (the build time in prerendered HTML).
An event moves to the archive at 06:00 UTC the morning after its date (shows run late). Each show gets a page at `/events/<slug>`
with tickets, lineup and a photo gallery with a lightbox, and upcoming shows also appear on
the artist's page. Redeploy after editing the file, as with artists.

## Sound

The header has a ( Sound off / on ) switch. Sound is off until the visitor turns it on, and
the choice is remembered (after a reload it resumes on the first click or key press).

- **Ambient:** by default a synthesised "club next door" (low pad, soft kick and hats
  behind a low-pass filter) made in the browser, so no file is needed. To use a real loop,
  put it in `public/audio/` and set `ambientSrc` in `content/site.ts`.
- **Previews:** the ambient fades out completely while an artist preview plays and comes back after.
- Everything lives in `lib/sound.ts`; audio pauses while the tab is hidden.

## Next show bar

The thin bar under the nav shows the next upcoming event from `content/events.ts` with a
countdown ("In 4 days", "Tomorrow", "Tonight") and links to it. It moves on by itself.

## Brand system

- Tokens: `tailwind.config.ts` (loaded via `@config` in `app/globals.css`) — `ink #000000`,
  `paper #ffffff`, `signal #ef290f`, `mist #d8d8d8`. Fluid type scale `text-display-*`, `text-lead`.
- Font: DM Sans variable (wght + opsz) via `next/font/local`, `app/fonts/`.
- Logo: `components/brand/Logo.tsx` (inline SVG, segment animation, `tone` = white/black/red/grey,
  `bleed` for edge-to-edge). Static files in `public/logos/`.
- Contrast: paper on signal is ~4.2:1, so filled signal surfaces use ink text (~5:1).

## Motion

Tokens in `lib/motion.ts` (expo-out `[0.16, 1, 0.3, 1]`, durations, stagger).

- Intro loader (`components/motion/IntroLoader.tsx`) — once per session; skipped for reduced motion.
- Route transitions (`app/(site)/template.tsx`) — signal curtain + rise on every navigation.
- Scroll reveals (`Reveal`, `RevealGroup`, `RevealLines`), wordmark marquee reacting to scroll velocity
  (`Marquee`), parentheses motif (`Parens`), custom cursor on fine pointers (`CustomCursor`,
  `data-cursor="Label"`), animated grain (`GrainOverlay`), Lenis smooth scroll (`SmoothScroll`).
- `prefers-reduced-motion` is honoured: no loader, no Lenis, no loops/parallax, and Framer transforms
  are disabled app-wide (`<MotionConfig reducedMotion="user">` in `SmoothScroll`) — only fades remain.

## Deploy (Netlify)

`netlify.toml` builds the site with `npm run build`; Netlify detects Next.js and runs it on its own
Next.js runtime. A pull request gets a deploy preview, which is how the team tests before launch
(branch deploys can also be switched on in Netlify → Site configuration → Build & deploy).

1. Set the environment variables above in Netlify (Site configuration → Environment variables).
   For a preview of the whole site, set `NEXT_PUBLIC_SITE_MODE=full` for deploy previews.
2. For Notion, `NOTION_TOKEN` plus `NOTION_DATABASE_ID` (or the old `DB_ID`) — the same values the old
   static form used.
3. Deploy. Point `butikmusic.com` at the site in Netlify → Domain management.

Security headers (no framing, nosniff, referrer and permissions policies) are set in `next.config.ts`.
