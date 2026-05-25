import { categories as adaptedCategories } from "@/data/categories";
import { products as adaptedProducts } from "@/data/products";
import { canUseMockFallback, storefrontConfig } from "@/lib/config/storefront";
import { getMedusaCategories } from "@/lib/medusa/categories";
import { getProductByHandle as getMedusaProductByHandle, getMedusaProducts } from "@/lib/medusa/products";
import type { StoreCategory, StoreProduct } from "@/types/storefront";

export function getStoreProducts() {
  return adaptedProducts;
}

export async function getProducts(): Promise<StoreProduct[]> {
  if (!storefrontConfig.useMedusa) return adaptedProducts;

  try {
    return await getMedusaProducts({ limit: 100 });
  } catch (error) {
    if (canUseMockFallback()) return adaptedProducts;
    throw error;
  }
}

export function getStoreCategories() {
  return adaptedCategories;
}

export async function getCategories(): Promise<StoreCategory[]> {
  if (!storefrontConfig.useMedusa) return adaptedCategories;

  try {
    return await getMedusaCategories({ limit: 100 });
  } catch (error) {
    if (canUseMockFallback()) return adaptedCategories;
    throw error;
  }
}

export function getStoreProductByHandle(handle: string) {
  return adaptedProducts.find((product) => product.handle === handle);
}

export async function getProductByHandle(handle: string): Promise<StoreProduct | undefined> {
  if (!storefrontConfig.useMedusa) return getStoreProductByHandle(handle);

  try {
    const product = await getMedusaProductByHandle(handle);
    if (product) return product;
    if (canUseMockFallback()) return getStoreProductByHandle(handle);
    return undefined;
  } catch (error) {
    if (canUseMockFallback()) return getStoreProductByHandle(handle);
    throw error;
  }
}

export function getStoreCategoryByHandle(handle: string) {
  return adaptedCategories.find((category) => category.handle === handle);
}

export async function getCategoryByHandle(handle: string): Promise<StoreCategory | undefined> {
  const categories = await getCategories();
  return categories.find((category) => category.handle === handle);
}

export const products = adaptedProducts;
export const categories = adaptedCategories;
export const arrivals = adaptedProducts.slice(0, 4);
export const trending = [adaptedProducts[3], adaptedProducts[5], adaptedProducts[1], adaptedProducts[6]].filter(Boolean);
export const topRated = [adaptedProducts[0], adaptedProducts[7], adaptedProducts[2], adaptedProducts[4]].filter(Boolean);
