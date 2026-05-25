import { adaptMedusaRegions, type MedusaStoreRegion } from "@/lib/adapters/medusa-region-adapter";
import { canUseMockFallback } from "@/lib/config/storefront";
import { medusaStoreFetch } from "@/lib/medusa/client";
import type { StoreRegion } from "@/types/storefront";

type MedusaRegionsResponse = {
  regions: MedusaStoreRegion[];
};

const developmentAngolaRegion: StoreRegion = {
  id: "region_aoa_development",
  name: "Angola",
  currencyCode: "AOA",
  countryCodes: ["ao"]
};

function findAngolaRegion(regions: StoreRegion[]) {
  return regions.find((region) => {
    const hasAngolaCountry = region.countryCodes.includes("ao");
    const hasAoaCurrency = region.currencyCode.toUpperCase() === "AOA";
    const hasAngolaName = region.name.toLowerCase().includes("angola");

    return hasAoaCurrency && (hasAngolaCountry || hasAngolaName);
  });
}

export async function getMedusaRegions(): Promise<StoreRegion[]> {
  const response = await medusaStoreFetch<MedusaRegionsResponse>("/store/regions", {
    query: {
      fields: "*countries"
    },
    next: { revalidate: 300 }
  });

  return adaptMedusaRegions(response.regions);
}

export async function getDefaultRegion(): Promise<StoreRegion> {
  try {
    const regions = await getMedusaRegions();
    const angolaRegion = findAngolaRegion(regions);

    if (angolaRegion) return angolaRegion;
    if (canUseMockFallback()) return developmentAngolaRegion;

    throw new Error("A regiao Angola/AOA nao esta configurada na Medusa Store API.");
  } catch (error) {
    if (canUseMockFallback()) return developmentAngolaRegion;
    throw error;
  }
}

export async function getRegionById(regionId: string): Promise<StoreRegion | undefined> {
  const regions = await getMedusaRegions();
  return regions.find((region) => region.id === regionId);
}
