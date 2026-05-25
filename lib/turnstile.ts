import "server-only";
import { getServerEnv } from "@/lib/server/env";

export type TurnstileVerification = {
  ok: boolean;
  bypassed: boolean;
  reason?: string;
  challengeTs?: string;
  hostname?: string;
  action?: string;
};

type CloudflareSiteverifyResponse = {
  success: boolean;
  "error-codes"?: string[];
  challenge_ts?: string;
  hostname?: string;
  action?: string;
};

export function isTurnstileConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && getServerEnv("TURNSTILE_SECRET_KEY"));
}

export async function verifyTurnstileToken(token?: string | null, remoteIp?: string | null): Promise<TurnstileVerification> {
  const secret = getServerEnv("TURNSTILE_SECRET_KEY");
  const mode = getServerEnv("TURNSTILE_ENFORCEMENT_MODE", "observe");

  if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
    return { ok: true, bypassed: true, reason: "turnstile_not_configured" };
  }

  if (!token) {
    return mode === "strict"
      ? { ok: false, bypassed: false, reason: "missing_token" }
      : { ok: true, bypassed: true, reason: "missing_token_observe_mode" };
  }

  try {
    const body = new URLSearchParams();
    body.set("secret", secret);
    body.set("response", token);
    if (remoteIp) body.set("remoteip", remoteIp);

    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      cache: "no-store"
    });
    const payload = (await response.json()) as CloudflareSiteverifyResponse;

    if (payload.success) {
      return {
        ok: true,
        bypassed: false,
        challengeTs: payload.challenge_ts,
        hostname: payload.hostname,
        action: payload.action
      };
    }

    return mode === "strict"
      ? { ok: false, bypassed: false, reason: payload["error-codes"]?.join(",") ?? "verification_failed" }
      : { ok: true, bypassed: true, reason: payload["error-codes"]?.join(",") ?? "verification_failed_observe_mode" };
  } catch {
    return mode === "strict"
      ? { ok: false, bypassed: false, reason: "siteverify_unavailable" }
      : { ok: true, bypassed: true, reason: "siteverify_unavailable_observe_mode" };
  }
}
