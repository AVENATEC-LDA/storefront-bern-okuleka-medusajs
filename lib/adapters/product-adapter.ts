import type { Product } from "@/types/store";
import type { MoneyAmount, ProductVariant, StoreCategory, StoreImage, StoreProduct } from "@/types/storefront";

const currencyCode = "AOA";

const variantLabelMap: Record<string, string> = {
  size: "Tamanho",
  scent: "Aroma",
  tone: "Tom"
};

export function createMoneyAmount(amount: number, currency = currencyCode): MoneyAmount {
  return { amount, currencyCode: currency };
}

function imageFromUrl(url: string, alt?: string): StoreImage {
  return { url, alt };
}

function createDefaultVariant(product: Product): ProductVariant {
  return {
    id: `${product.id}-default`,
    title: "Padrão",
    sku: product.id.toUpperCase(),
    inventoryQuantity: product.stock,
    manageInventory: typeof product.stock === "number",
    allowBackorder: false,
    options: {},
    price: createMoneyAmount(product.price),
    compareAtPrice: product.compareAtPrice ? createMoneyAmount(product.compareAtPrice) : undefined
  };
}

function createVariants(product: Product): ProductVariant[] {
  const entries = Object.entries(product.variants ?? {}).filter(([, values]) => values?.length);
  if (!entries.length) return [createDefaultVariant(product)];

  const combinations = entries.reduce<Record<string, string>[]>(
    (sets, [key, values]) => sets.flatMap((set) => values.map((value) => ({ ...set, [key]: value }))),
    [{}]
  );

  return combinations.map((options, index) => ({
    id: `${product.id}-variant-${index + 1}`,
    title: Object.values(options).join(" / "),
    sku: `${product.id}-${index + 1}`.toUpperCase(),
    inventoryQuantity: product.stock,
    manageInventory: typeof product.stock === "number",
    allowBackorder: false,
    options,
    price: createMoneyAmount(product.price),
    compareAtPrice: product.compareAtPrice ? createMoneyAmount(product.compareAtPrice) : undefined
  }));
}

export function adaptMockProduct(product: Product, categories: StoreCategory[] = []): StoreProduct {
  const category = categories.find((item) => item.name.toLowerCase() === product.category.toLowerCase());
  const gallery = product.gallery?.length ? product.gallery : [product.image, product.hoverImage].filter((url): url is string => Boolean(url));
  const variants = createVariants(product);

  return {
    id: product.id,
    title: product.name,
    handle: product.slug,
    description: product.description,
    brand: product.brand,
    category,
    categoryName: category?.name ?? product.category,
    thumbnail: imageFromUrl(product.image, product.name),
    hoverImage: product.hoverImage ? imageFromUrl(product.hoverImage, product.name) : undefined,
    images: gallery.map((url) => imageFromUrl(url, product.name)),
    variants,
    options: Object.entries(product.variants ?? {}).map(([key, values]) => ({
      id: key,
      title: variantLabelMap[key] ?? key,
      values
    })),
    price: createMoneyAmount(product.price),
    compareAtPrice: product.compareAtPrice ? createMoneyAmount(product.compareAtPrice) : undefined,
    rating: product.rating,
    reviewCount: product.rating ? 12 : undefined,
    badge: product.badge,
    benefits: product.benefits,
    usage: product.usage,
    ingredients: product.ingredients,
    deliveryNote: product.deliveryNote,
    metadata: {
      mockSource: "legacy-anon-rewrite"
    }
  };
}

export function adaptMockProducts(products: Product[], categories: StoreCategory[] = []): StoreProduct[] {
  return products.map((product) => adaptMockProduct(product, categories));
}

export function getDefaultVariant(product: StoreProduct): ProductVariant {
  return product.variants[0];
}
