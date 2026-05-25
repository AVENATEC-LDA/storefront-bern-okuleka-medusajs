import type { StoreShippingMethod } from "@/types/storefront";

export type MedusaShippingOption = {
  id: string;
  name?: string | null;
  amount?: number | null;
  price_type?: string | null;
  provider_id?: string | null;
  data?: Record<string, unknown> | null;
  metadata?: Record<string, unknown> | null;
};

function readDescription(option: MedusaShippingOption) {
  const source = option.metadata?.description ?? option.data?.description;
  return typeof source === "string" ? source : undefined;
}

export function adaptMedusaShippingOption(option: MedusaShippingOption, currencyCode = "AOA"): StoreShippingMethod {
  const amount = option.amount ?? 0;

  return {
    id: option.id,
    name: option.name ?? "Metodo de entrega",
    description: readDescription(option),
    amount,
    currencyCode: currencyCode.toUpperCase(),
    price: {
      amount,
      currencyCode: currencyCode.toUpperCase()
    },
    providerId: option.provider_id ?? undefined,
    metadata: {
      ...(option.metadata ?? {}),
      ...(option.data ?? {}),
      priceType: option.price_type
    }
  };
}

export function adaptMedusaShippingOptions(options: MedusaShippingOption[], currencyCode = "AOA"): StoreShippingMethod[] {
  return options.map((option) => adaptMedusaShippingOption(option, currencyCode));
}
