import type { MoneyAmount, StoreCart, StoreProduct } from "@/types/storefront";
import { createMoneyAmount, getDefaultVariant } from "@/lib/adapters/product-adapter";

export type CartLineInput = {
  productId: string;
  variantId?: string;
  quantity: number;
};

function multiplyMoney(value: MoneyAmount, quantity: number): MoneyAmount {
  return { amount: value.amount * quantity, currencyCode: value.currencyCode };
}

export function adaptMockCart({
  id = "mock-cart",
  lines,
  products,
  shippingAmount = 0,
  discountAmount = 0,
  currencyCode = "AOA"
}: {
  id?: string;
  lines: CartLineInput[];
  products: StoreProduct[];
  shippingAmount?: number;
  discountAmount?: number;
  currencyCode?: string;
}): StoreCart {
  const items = lines
    .map((line) => {
      const product = products.find((item) => item.id === line.productId);
      if (!product) return null;

      const variant = product.variants.find((item) => item.id === line.variantId) ?? getDefaultVariant(product);
      return {
        id: `${product.id}:${variant.id}`,
        productId: product.id,
        variantId: variant.id,
        title: product.title,
        subtitle: product.categoryName,
        handle: product.handle,
        thumbnail: product.thumbnail,
        quantity: line.quantity,
        unitPrice: variant.price,
        compareAtPrice: variant.compareAtPrice,
        total: multiplyMoney(variant.price, line.quantity),
        options: variant.options,
        inventoryQuantity: variant.inventoryQuantity,
        metadata: {
          mockProductId: product.id
        }
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const subtotalAmount = items.reduce((total, item) => total + item.total.amount, 0);
  const totalAmount = Math.max(subtotalAmount - discountAmount + shippingAmount, 0);

  return {
    id,
    currencyCode,
    items,
    subtotal: createMoneyAmount(subtotalAmount, currencyCode),
    discountTotal: createMoneyAmount(discountAmount, currencyCode),
    shippingTotal: createMoneyAmount(shippingAmount, currencyCode),
    taxTotal: createMoneyAmount(0, currencyCode),
    total: createMoneyAmount(totalAmount, currencyCode),
    metadata: {
      mock: true
    }
  };
}

