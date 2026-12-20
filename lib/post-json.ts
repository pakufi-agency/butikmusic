export type PostResult = { ok: true } | { ok: false; error: string };

/** POST JSON to a route handler and normalise the response. */
export async function postJson(url: string, data: unknown): Promise<PostResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    return { ok: false, error: body?.error ?? "Something went wrong. Please try again." };
  } catch {
    return { ok: false, error: "No connection. Check your network and try again." };
  }
}
