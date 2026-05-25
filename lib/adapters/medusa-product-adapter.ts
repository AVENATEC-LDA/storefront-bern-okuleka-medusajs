import type { MoneyAmount, ProductVariant, StoreCategory, StoreImage, StoreProduct } from "@/types/storefront";

type MedusaCalculatedPrice = {
  calculated_amount?: number | null;
  original_amount?: number | null;
  currency_code?: string | null;
};

type MedusaVariantOption = {
  value?: string | null;
  option?: { title?: string | null } | null;
  option_id?: string | null;
};

type MedusaVariant = {
  id: string;
  title?: string | null;
  sku?: string | null;
  inventory_quantity?: number | null;
  calculated_price?: MedusaCalculatedPrice | null;
  options?: MedusaVariantOption[] | Record<string, string> | null;
  metadata?: Record<string, unknown> | null;
};

type MedusaProductOption = {
  id: string;
  title?: string | null;
  values?: { value?: string | null }[] | null;
};

export type MedusaStoreProduct = {
  id: string;
  title?: string | null;
  handle?: string | null;
  subtitle?: string | null;
  description?: string | null;
  thumbnail?: string | null;
  images?: { url?: string | null }[] | null;
  variants?: MedusaVariant[] | null;
  options?: MedusaProductOption[] | null;
  categories?: { id: string; name?: string | null; handle?: string | null }[] | null;
  collection?: { id: string; title?: string | null; handle?: string | null } | null;
  metadata?: Record<string, unknown> | null;
};

function money(amount?: number | null, currencyCode?: string | null): MoneyAmount {
  return { amount: amount ?? 0, currencyCode: currencyCode?.toUpperCase() ?? "AOA" };
}

function compareAtPrice(price?: MedusaCalculatedPrice | null): MoneyAmount | undefined {
  const calculatedAmount = price?.calculated_amount ?? price?.original_amount;
  if (typeof price?.original_amount !== "number" || typeof calculatedAmount !== "number") return undefined;
  if (price.original_amount <= calculatedAmount) return undefined;
  return money(price.original_amount, price.currency_code);
}

function image(url?: string | null, alt?: string): StoreImage | undefined {
  return url ? { url, alt } : undefined;
}

function variantOptions(options: MedusaVariant["options"]): Record<string, string> {
  if (!options) return {};
  if (!Array.isArray(options)) return options;
  return options.reduce<Record<string, string>>((acc, option) => {
    const key = option.option?.title ?? option.option_id ?? "Opção";
    if (option.value) acc[key.toLowerCase()] = option.value;
    return acc;
  }, {});
}

export function adaptMedusaProduct(product: MedusaStoreProduct): StoreProduct {
  const title = product.title ?? "Produto";
  const category = product.categories?.[0];
  const storeCategory: StoreCategory | undefined = category
    ? { id: category.id, name: category.name ?? "Categoria", handle: category.handle ?? category.id }
    : undefined;
  const firstVariant = product.variants?.[0];
  const firstPrice = firstVariant?.calculated_price;
  const thumbnail = image(product.thumbnail, title) ?? image(product.images?.[0]?.url, title) ?? { url: "/assets/images/products/1.jpg", alt: title };
  const images = (product.images ?? []).map((item) => image(item.url, title)).filter((item): item is StoreImage => Boolean(item));
  const variants: ProductVariant[] = (product.variants ?? []).map((variant) => {
    const price = variant.calculated_price;
    return {
      id: variant.id,
      title: variant.title ?? title,
      sku: variant.sku ?? undefined,
      inventoryQuantity: variant.inventory_quantity ?? undefined,
      manageInventory: typeof variant.inventory_quantity === "number",
      allowBackorder: false,
      options: variantOptions(variant.options),
      price: money(price?.calculated_amount ?? price?.original_amount, price?.currency_code),
      compareAtPrice: compareAtPrice(price),
      metadata: variant.metadata ?? undefined
    };
  });

  return {
    id: product.id,
    title,
    handle: product.handle ?? product.id,
    subtitle: product.subtitle ?? undefined,
    description: product.description ?? undefined,
    brand: typeof product.metadata?.brand === "string" ? product.metadata.brand : undefined,
    category: storeCategory,
    categoryName: storeCategory?.name ?? "Produtos",
    collection: product.collection
      ? {
          id: product.collection.id,
          title: product.collection.title ?? "Coleção",
          handle: product.collection.handle ?? product.collection.id
        }
      : undefined,
    thumbnail,
    images: images.length ? images : [thumbnail],
    variants: variants.length
      ? variants
      : [
          {
            id: `${product.id}-default`,
            title,
            options: {},
            price: money(firstPrice?.calculated_amount ?? firstPrice?.original_amount, firstPrice?.currency_code)
          }
        ],
    options:
      product.options?.map((option) => ({
        id: option.id,
        title: option.title ?? "Opção",
        values: (option.values ?? []).map((value) => value.value).filter((value): value is string => Boolean(value))
      })) ?? [],
    price: money(firstPrice?.calculated_amount ?? firstPrice?.original_amount, firstPrice?.currency_code),
    compareAtPrice: compareAtPrice(firstPrice),
    rating: typeof product.metadata?.rating === "number" ? product.metadata.rating : undefined,
    reviewCount: typeof product.metadata?.reviewCount === "number" ? product.metadata.reviewCount : undefined,
    badge: product.metadata?.badge === "sale" || product.metadata?.badge === "new" || product.metadata?.badge === "hot" ? product.metadata.badge : undefined,
    benefits: Array.isArray(product.metadata?.benefits) ? (product.metadata.benefits as string[]) : undefined,
    usage: Array.isArray(product.metadata?.usage) ? (product.metadata.usage as string[]) : undefined,
    ingredients: typeof product.metadata?.ingredients === "string" ? product.metadata.ingredients : undefined,
    deliveryNote: typeof product.metadata?.deliveryNote === "string" ? product.metadata.deliveryNote : undefined,
    metadata: product.metadata ?? undefined
  };
}

export function adaptMedusaProducts(products: MedusaStoreProduct[]): StoreProduct[] {
  return products.map((product) => adaptMedusaProduct(product));
}
