import "server-only";
import { NextResponse } from "next/server";
import { z, type ZodType } from "zod";
import { clientKey, rateLimit } from "./rate-limit";

type Handler<T> = (data: T) => Promise<{ delivered: boolean }>;

/**
 * Shared POST pipeline: rate limit → JSON → honeypot → validate → deliver.
 * `scope` names the form, so each form has its own rate-limit bucket.
 * In production a submission that reached no real destination is an error,
 * so nobody is told "sent" while their message only went to a log.
 */
export async function handleSubmission<T extends { fax?: string }>(
  scope: string,
  request: Request,
  schema: ZodType<T>,
  deliver: Handler<T>,
) {
  if (!rateLimit(clientKey(request, scope))) {
    return NextResponse.json({ error: "Too many submissions. Try again later." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled → pretend success, do nothing.
  if (
    typeof body === "object" &&
    body !== null &&
    "fax" in body &&
    (body as { fax?: unknown }).fax
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form.", issues: z.flattenError(parsed.error).fieldErrors },
      { status: 400 },
    );
  }

  try {
    const { delivered } = await deliver(parsed.data);
    if (!delivered && process.env.NODE_ENV === "production") {
      console.error("[submission] no delivery transport configured — see lib/mail.ts");
      return NextResponse.json(
        { error: `We couldn't send this right now. Please email us directly.` },
        { status: 503 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[submission] delivery failed", err);
    return NextResponse.json(
      { error: "Something went wrong sending this. Please try again or email us." },
      { status: 502 },
    );
  }
}
