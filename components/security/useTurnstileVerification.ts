"use client";

import { useCallback, useState } from "react";

export function useTurnstileVerification() {
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileStatus, setTurnstileStatus] = useState<string | null>(null);

  const verifyTurnstile = useCallback(async () => {
    if (!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
      return true;
    }

    try {
      const response = await fetch("/api/security/turnstile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: turnstileToken })
      });
      const payload = (await response.json()) as { ok?: boolean; bypassed?: boolean; reason?: string };

      if (payload.bypassed && payload.reason) {
        setTurnstileStatus(`Turnstile em modo observação: ${payload.reason}`);
      } else {
        setTurnstileStatus(null);
      }

      return Boolean(payload.ok);
    } catch {
      setTurnstileStatus("Turnstile indisponível; fluxo legítimo mantido.");
      return true;
    }
  }, [turnstileToken]);

  return {
    turnstileToken,
    setTurnstileToken,
    turnstileStatus,
    verifyTurnstile
  };
}
