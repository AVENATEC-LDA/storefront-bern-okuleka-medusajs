import { adaptMedusaCart, type MedusaStoreCart } from "@/lib/adapters/medusa-cart-adapter";
import { medusaStoreFetch } from "@/lib/medusa/client";
import type { StoreAddress, StoreCart } from "@/types/storefront";

type MedusaCartResponse = {
  cart?: MedusaStoreCart;
  parent?: MedusaStoreCart;
};

function cartFromResponse(response: MedusaCartResponse): StoreCart {
  const cart = response.cart ?? response.parent;
  if (!cart) throw new Error("Medusa Store API nao retornou carrinho.");
  return adaptMedusaCart(cart);
}

function medusaAddress(address: StoreAddress) {
  return {
    first_name: address.firstName,
    last_name: address.lastName,
    company: address.company,
    address_1: address.address1,
    address_2: address.address2,
    city: address.city,
    province: address.province,
    postal_code: address.postalCode,
    country_code: address.countryCode.toLowerCase(),
    phone: address.phone
  };
}

export async function createCart(regionId: string): Promise<StoreCart> {
  const response = await medusaStoreFetch<MedusaCartResponse>("/store/carts", {
    method: "POST",
    body: {
      region_id: regionId
    }
  });

  return cartFromResponse(response);
}

export async function getCart(cartId: string): Promise<StoreCart> {
  const response = await medusaStoreFetch<MedusaCartResponse>(`/store/carts/${cartId}`, {
    next: { revalidate: 0 }
  });

  return cartFromResponse(response);
}

export async function addToCart(cartId: string, variantId: string, quantity: number): Promise<StoreCart> {
  const response = await medusaStoreFetch<MedusaCartResponse>(`/store/carts/${cartId}/line-items`, {
    method: "POST",
    body: {
      variant_id: variantId,
      quantity
    }
  });

  return cartFromResponse(response);
}

export async function updateCartItem(cartId: string, lineItemId: string, quantity: number): Promise<StoreCart> {
  const response = await medusaStoreFetch<MedusaCartResponse>(`/store/carts/${cartId}/line-items/${lineItemId}`, {
    method: "POST",
    body: {
      quantity
    }
  });

  return cartFromResponse(response);
}

export async function removeCartItem(cartId: string, lineItemId: string): Promise<StoreCart> {
  const response = await medusaStoreFetch<MedusaCartResponse>(`/store/carts/${cartId}/line-items/${lineItemId}`, {
    method: "DELETE"
  });

  return cartFromResponse(response);
}

export async function setCartEmail(cartId: string, email: string): Promise<StoreCart> {
  const response = await medusaStoreFetch<MedusaCartResponse>(`/store/carts/${cartId}`, {
    method: "POST",
    body: { email }
  });

  return cartFromResponse(response);
}

export async function setShippingAddress(cartId: string, address: StoreAddress): Promise<StoreCart> {
  const response = await medusaStoreFetch<MedusaCartResponse>(`/store/carts/${cartId}`, {
    method: "POST",
    body: {
      shipping_address: medusaAddress(address)
    }
  });

  return cartFromResponse(response);
}
