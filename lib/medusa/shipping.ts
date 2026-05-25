import { adaptMedusaCart, type MedusaStoreCart } from "@/lib/adapters/medusa-cart-adapter";
import { adaptMedusaShippingOptions, type MedusaShippingOption } from "@/lib/adapters/medusa-shipping-adapter";
import { medusaStoreFetch } from "@/lib/medusa/client";
import type { StoreCart, StoreShippingMethod } from "@/types/storefront";

type MedusaShippingOptionsResponse = {
  shipping_options?: MedusaShippingOption[];
  shippingOptions?: MedusaShippingOption[];
};

type MedusaCartResponse = {
  cart?: MedusaStoreCart;
  parent?: MedusaStoreCart;
};

function cartFromResponse(response: MedusaCartResponse): StoreCart {
  const cart = response.cart ?? response.parent;
  if (!cart) throw new Error("Medusa Store API nao retornou carrinho.");
  return adaptMedusaCart(cart);
}

export async function listShippingOptions(cartId: string, currencyCode = "AOA"): Promise<StoreShippingMethod[]> {
  const response = await medusaStoreFetch<MedusaShippingOptionsResponse>("/store/shipping-options", {
    query: {
      cart_id: cartId,
      fields: "*"
    },
    next: { revalidate: 0 }
  });

  return adaptMedusaShippingOptions(response.shipping_options ?? response.shippingOptions ?? [], currencyCode);
}

export async function addShippingMethod(cartId: string, shippingOptionId: string): Promise<StoreCart> {
  const response = await medusaStoreFetch<MedusaCartResponse>(`/store/carts/${cartId}/shipping-methods`, {
    method: "POST",
    body: {
      option_id: shippingOptionId
    }
  });

  return cartFromResponse(response);
}
