/**
 * Basic fixed-window rate limit, in memory.
 * Good enough to blunt casual abuse. On serverless each instance has its own
 * memory, so for real guarantees swap this for a shared store (e.g. Upstash Redis).
 */
export const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 } as const;

/** Above this many tracked clients, expired entries are swept. */
const SWEEP_AT = 1_000;

const hits = new Map<string, { count: number; reset: number }>();

function sweep(now: number) {
  for (const [key, entry] of hits) if (entry.reset < now) hits.delete(key);
}

export function rateLimit(
  key: string,
  max: number = RATE_LIMIT.max,
  windowMs: number = RATE_LIMIT.windowMs,
): boolean {
  const now = Date.now();
  if (hits.size >= SWEEP_AT) sweep(now);
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= max;
}

/**
 * Identifies the visitor for rate limiting. Prefers headers the hosting
 * platform sets itself (a client can't forge them); `x-forwarded-for` is
 * read from its last hop, the one the nearest proxy appended.
 * `scope` keeps each form in its own bucket.
 */
export function clientKey(request: Request, scope: string): string {
  const h = request.headers;
  const ip =
    h.get("x-nf-client-connection-ip") ?? // Netlify
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",").at(-1)?.trim() ??
    "unknown";
  return `${scope}:${ip}`;
}
