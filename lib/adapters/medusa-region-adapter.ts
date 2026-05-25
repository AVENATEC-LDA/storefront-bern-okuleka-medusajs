import type { StoreRegion } from "@/types/storefront";

type MedusaCountry = {
  iso_2?: string | null;
};

export type MedusaStoreRegion = {
  id: string;
  name?: string | null;
  currency_code?: string | null;
  tax_rate?: number | null;
  countries?: MedusaCountry[] | null;
  metadata?: Record<string, unknown> | null;
};

export function adaptMedusaRegion(region: MedusaStoreRegion): StoreRegion {
  return {
    id: region.id,
    name: region.name ?? "Regiao",
    currencyCode: region.currency_code?.toUpperCase() ?? "AOA",
    countryCodes: (region.countries ?? [])
      .map((country) => country.iso_2?.toLowerCase())
      .filter((countryCode): countryCode is string => Boolean(countryCode)),
    taxRate: region.tax_rate ?? undefined,
    metadata: region.metadata ?? undefined
  };
}

export function adaptMedusaRegions(regions: MedusaStoreRegion[]): StoreRegion[] {
  return regions.map((region) => adaptMedusaRegion(region));
}
