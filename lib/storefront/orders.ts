import type { StoreOrder } from "@/types/storefront";
import { adaptMockCart } from "@/lib/adapters/cart-adapter";
import { createMoneyAmount } from "@/lib/adapters/product-adapter";
import { getStoreProducts } from "@/lib/storefront/catalog";

const products = getStoreProducts();

export const mockOrders: StoreOrder[] = [
  {
    id: "bo-beta-1001",
    displayId: "BO-BETA-1001",
    email: "cliente.beta@bernokuleka.com",
    status: "pending",
    paymentStatus: "pending",
    fulfillmentStatus: "not_fulfilled",
    currencyCode: "AOA",
    items: adaptMockCart({
      id: "cart_beta_1001",
      lines: [
        { productId: products[0]?.id ?? "bio-oil", variantId: products[0]?.variants[0]?.id, quantity: 1 },
        { productId: products[3]?.id ?? "signature-perfume", variantId: products[3]?.variants[0]?.id, quantity: 1 }
      ],
      products,
      shippingAmount: 2500
    }).items,
    subtotal: createMoneyAmount((products[0]?.price.amount ?? 0) + (products[3]?.price.amount ?? 0)),
    shippingTotal: createMoneyAmount(2500),
    taxTotal: createMoneyAmount(0),
    discountTotal: createMoneyAmount(0),
    total: createMoneyAmount((products[0]?.price.amount ?? 0) + (products[3]?.price.amount ?? 0) + 2500),
    shippingAddress: {
      firstName: "Cliente",
      lastName: "Beta",
      address1: "Kilamba, Centralidade KK 5000, Bloco C",
      city: "Belas",
      province: "Luanda",
      countryCode: "AO",
      phone: "+244 946 718 952"
    },
    createdAt: new Date().toISOString()
  }
];

export function getStoreOrders(): StoreOrder[] {
  return mockOrders;
}

export function getStoreOrderById(id: string): StoreOrder | undefined {
  return mockOrders.find((order) => order.id === id || String(order.displayId) === id);
}

