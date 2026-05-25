export const storefrontConfig = {
  useMedusa: process.env.NEXT_PUBLIC_USE_MEDUSA === "true",
  allowMockFallback:
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_ALLOW_MOCK_FALLBACK !== "false",
  medusaFetchTimeout: Number(process.env.NEXT_PUBLIC_MEDUSA_FETCH_TIMEOUT ?? 2500),
  baseUrl: process.env.NEXT_PUBLIC_STOREFRONT_URL ?? "https://loja.bernokuleka.com",
  currencyCode: process.env.NEXT_PUBLIC_DEFAULT_CURRENCY ?? "AOA"
};

export function canUseMockFallback() {
  return !storefrontConfig.useMedusa || storefrontConfig.allowMockFallback;
}
