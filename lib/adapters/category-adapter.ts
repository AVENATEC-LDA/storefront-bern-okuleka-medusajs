import type { Category } from "@/types/store";
import type { StoreCategory, StoreImage } from "@/types/storefront";

function imageFromUrl(url?: string, alt?: string): StoreImage | undefined {
  return url ? { url, alt } : undefined;
}

export function adaptMockCategory(category: Category, parentId: string | null = null): StoreCategory {
  return {
    id: category.id,
    name: category.name,
    handle: category.slug,
    productCount: category.count,
    parentId,
    image: imageFromUrl(category.image, category.name),
    icon: imageFromUrl(category.icon, category.name),
    children: category.children?.map((child) => ({
      id: `${category.id}-${child.name.toLowerCase().replace(/\s+/g, "-")}`,
      name: child.name,
      handle: child.name.toLowerCase().replace(/\s+/g, "-"),
      productCount: child.count,
      parentId: category.id
    }))
  };
}

export function adaptMockCategories(categories: Category[]): StoreCategory[] {
  return categories.map((category) => adaptMockCategory(category));
}

