import { storefrontConfig } from "@/lib/config/storefront";

const defaultBackendUrl = "http://localhost:9000";

export type MedusaRequestOptions = {
  query?: Record<string, string | number | boolean | undefined>;
  method?: "GET" | "POST" | "DELETE";
  body?: unknown;
  next?: NextFetchRequestConfig;
};

export function getMedusaBackendUrl() {
  return (process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL ?? defaultBackendUrl).replace(/\/$/, "");
}

export async function medusaStoreFetch<T>(path: string, options: MedusaRequestOptions = {}): Promise<T> {
  const url = new URL(`${getMedusaBackendUrl()}${path}`);
  Object.entries(options.query ?? {}).forEach(([key, value]) => {
    if (typeof value !== "undefined") url.searchParams.set(key, String(value));
  });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), storefrontConfig.medusaFetchTimeout);

  let response: Response;
  try {
    response = await fetch(url, {
      method: options.method ?? "GET",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY
          ? { "x-publishable-api-key": process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY }
          : {})
      },
      body: typeof options.body === "undefined" ? undefined : JSON.stringify(options.body),
      next: options.next,
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    throw new Error(`Medusa Store API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}
