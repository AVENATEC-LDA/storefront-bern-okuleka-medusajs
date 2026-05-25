import { adaptMedusaCategories, type MedusaProductCategory } from "@/lib/adapters/medusa-category-adapter";
import { medusaStoreFetch } from "@/lib/medusa/client";
import type { StoreCategory } from "@/types/storefront";

type MedusaCategoriesResponse = {
  product_categories?: MedusaProductCategory[];
  productCategories?: MedusaProductCategory[];
  count?: number;
};

export async function getMedusaCategories({
  limit = 100,
  offset = 0
}: {
  limit?: number;
  offset?: number;
} = {}): Promise<StoreCategory[]> {
  const response = await medusaStoreFetch<MedusaCategoriesResponse>("/store/product-categories", {
    query: {
      limit,
      offset,
      fields: "*category_children,*products"
    },
    next: { revalidate: 300 }
  });

  return adaptMedusaCategories(response.product_categories ?? response.productCategories ?? []);
}

