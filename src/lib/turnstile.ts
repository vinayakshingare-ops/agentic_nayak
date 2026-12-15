/**
 * Verifies a Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is configured.
 * Returns { ok: true } when Turnstile is not yet configured in local dev.
 */
export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string
): Promise<{ ok: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return { ok: true };
  }

  if (!token) {
    return { ok: false, error: "Please complete the verification check." };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      ...(remoteIp && remoteIp !== "unknown" ? { remoteip: remoteIp } : {}),
    });

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      }
    );

    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      return { ok: false, error: "Spam check failed. Please try again." };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "Unable to verify spam check right now." };
  }
}
