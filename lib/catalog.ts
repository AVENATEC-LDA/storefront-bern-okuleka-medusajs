import { categories, getCategoryByHandle, getProductByHandle, getProducts, products } from "@/lib/storefront/catalog";
import type { StoreProduct } from "@/types/storefront";

export function getProductBySlug(slug: string) {
  return products.find((product) => product.handle === slug);
}

export async function getProductBySlugAsync(slug: string) {
  return getProductByHandle(slug);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.handle === slug);
}

export async function getCategoryBySlugAsync(slug: string) {
  return getCategoryByHandle(slug);
}

export function filterProducts({
  query,
  category,
  maxPrice,
  sort
}: {
  query?: string;
  category?: string;
  maxPrice?: number;
  sort?: string;
}) {
  const normalizedQuery = query?.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesQuery = normalizedQuery
      ? [product.title, product.brand, product.categoryName].filter(Boolean).some((value) => value!.toLowerCase().includes(normalizedQuery))
      : true;
    const matchesCategory = category ? product.categoryName.toLowerCase() === category.toLowerCase() : true;
    const matchesPrice = maxPrice ? product.price.amount <= maxPrice : true;

    return matchesQuery && matchesCategory && matchesPrice;
  });

  return filtered.sort((a, b) => {
    if (sort === "price-asc") return a.price.amount - b.price.amount;
    if (sort === "price-desc") return b.price.amount - a.price.amount;
    if (sort === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
    return a.title.localeCompare(b.title);
  });
}

export async function filterProductsAsync(filters: {
  query?: string;
  category?: string;
  maxPrice?: number;
  sort?: string;
}) {
  return filterProductList(await getProducts(), filters);
}

function filterProductList(
  productList: StoreProduct[],
  {
    query,
    category,
    maxPrice,
    sort
  }: {
    query?: string;
    category?: string;
    maxPrice?: number;
    sort?: string;
  }
) {
  const normalizedQuery = query?.trim().toLowerCase();

  const filtered = productList.filter((product) => {
    const matchesQuery = normalizedQuery
      ? [product.title, product.brand, product.categoryName].filter(Boolean).some((value) => value!.toLowerCase().includes(normalizedQuery))
      : true;
    const matchesCategory = category ? product.categoryName.toLowerCase() === category.toLowerCase() : true;
    const matchesPrice = maxPrice ? product.price.amount <= maxPrice : true;

    return matchesQuery && matchesCategory && matchesPrice;
  });

  return filtered.sort((a, b) => {
    if (sort === "price-asc") return a.price.amount - b.price.amount;
    if (sort === "price-desc") return b.price.amount - a.price.amount;
    if (sort === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
    return a.title.localeCompare(b.title);
  });
}
