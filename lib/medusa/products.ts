import { medusaStoreFetch } from "@/lib/medusa/client";
import { adaptMedusaProducts, type MedusaStoreProduct } from "@/lib/adapters/medusa-product-adapter";
import { getDefaultRegion } from "@/lib/medusa/regions";
import type { StoreProduct } from "@/types/storefront";

type MedusaProductsResponse = {
  products: MedusaStoreProduct[];
  count?: number;
};

export async function getMedusaProducts({
  limit = 20,
  offset = 0,
  q,
  categoryId,
  handle,
  regionId
}: {
  limit?: number;
  offset?: number;
  q?: string;
  categoryId?: string;
  handle?: string;
  regionId?: string;
} = {}): Promise<StoreProduct[]> {
  const region = regionId ? undefined : await getDefaultRegion();
  const resolvedRegionId = regionId ?? region?.id;

  const response = await medusaStoreFetch<MedusaProductsResponse>("/store/products", {
    query: {
      limit,
      offset,
      q,
      category_id: categoryId,
      handle,
      region_id: resolvedRegionId,
      fields: "*variants.calculated_price,*images,*categories,*collection,*options"
    },
    next: { revalidate: 60 }
  });

  return adaptMedusaProducts(response.products);
}

export async function getProductByHandle(handle: string, regionId?: string): Promise<StoreProduct | undefined> {
  const [product] = await getMedusaProducts({ handle, limit: 1, regionId });
  return product;
}
