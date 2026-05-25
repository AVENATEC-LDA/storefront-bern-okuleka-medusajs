import type { StoreCategory, StoreImage } from "@/types/storefront";

export type MedusaProductCategory = {
  id: string;
  name?: string | null;
  handle?: string | null;
  description?: string | null;
  parent_category_id?: string | null;
  category_children?: MedusaProductCategory[] | null;
  products?: { id: string }[] | null;
  metadata?: Record<string, unknown> | null;
};

function imageFromMetadata(category: MedusaProductCategory): StoreImage | undefined {
  const image = category.metadata?.image;
  const icon = category.metadata?.icon;
  if (typeof image === "string") return { url: image, alt: category.name ?? "Categoria" };
  if (typeof icon === "string") return { url: icon, alt: category.name ?? "Categoria" };
  return undefined;
}

export function adaptMedusaCategory(category: MedusaProductCategory, parentId: string | null = null): StoreCategory {
  const name = category.name ?? "Categoria";

  return {
    id: category.id,
    name,
    handle: category.handle ?? category.id,
    description: category.description ?? undefined,
    parentId: category.parent_category_id ?? parentId,
    image: imageFromMetadata(category),
    icon: imageFromMetadata(category),
    productCount: category.products?.length,
    children: category.category_children?.map((child) => adaptMedusaCategory(child, category.id))
  };
}

export function adaptMedusaCategories(categories: MedusaProductCategory[]): StoreCategory[] {
  return categories.map((category) => adaptMedusaCategory(category));
}

