import { z } from "zod";

/** Shared by the client forms and the route handlers. */

const optionalText = (max: number) => z.string().trim().max(max);

const httpUrl = z
  .string()
  .trim()
  .pipe(z.url({ protocol: /^https?$/, error: "Enter a full link, starting with https://" }));

const email = z.string().trim().pipe(z.email({ error: "Enter a valid email" }));

/** Most links an application can carry (the form stops offering more). */
export const MAX_LINKS = 8;

const optionalUrl = z.union([z.literal(""), httpUrl]);

export const linkPlatforms = ["Spotify", "Instagram", "SoundCloud", "Website", "Other"] as const;

export const applicationSchema = z.object({
  artistName: z.string().trim().min(1, "Your artist or project name").max(120),
  contactName: z.string().trim().min(1, "Who should we talk to?").max(120),
  email,
  phone: optionalText(40),
  genres: optionalText(200),
  links: z
    .array(z.object({ platform: z.enum(linkPlatforms), url: httpUrl }))
    .max(MAX_LINKS, `Up to ${MAX_LINKS} links`),
  basedIn: optionalText(120),
  bio: z
    .string()
    .trim()
    .min(20, "A few lines, at least")
    .max(2000, "Keep it under 2000 characters"),
  pressKit: optionalUrl,
  consent: z.boolean().refine((v) => v, "Please confirm"),
  /** Honeypot — must stay empty. */
  fax: z.string().max(0).optional(),
});

export type ApplicationInput = z.input<typeof applicationSchema>;
export type Application = z.output<typeof applicationSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Your name").max(120),
  email,
  company: optionalText(120),
  artist: optionalText(120),
  message: z.string().trim().min(10, "Tell us a little more").max(4000),
  fax: z.string().max(0).optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type Contact = z.output<typeof contactSchema>;
