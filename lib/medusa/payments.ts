import { adaptMedusaCart, type MedusaStoreCart } from "@/lib/adapters/medusa-cart-adapter";
import { adaptMedusaPaymentSession, type MedusaPaymentSession } from "@/lib/adapters/medusa-payment-adapter";
import { medusaStoreFetch } from "@/lib/medusa/client";
import type { StoreCart } from "@/types/storefront";
import type { StorePaymentSession } from "@/types/payment";

type MedusaPaymentSessionResponse = {
  payment_session?: MedusaPaymentSession;
  paymentSession?: MedusaPaymentSession;
  cart?: MedusaStoreCart & {
    payment_session?: MedusaPaymentSession | null;
    payment_sessions?: MedusaPaymentSession[] | null;
  };
};

type MedusaCartCompleteResponse = {
  type?: "cart" | "order";
  cart?: MedusaStoreCart;
  order?: unknown;
  data?: unknown;
};

function sessionFromResponse(response: MedusaPaymentSessionResponse, providerId?: string): StorePaymentSession {
  const direct = response.payment_session ?? response.paymentSession;
  const fromCart =
    response.cart?.payment_session ??
    response.cart?.payment_sessions?.find((session) => (providerId ? session.provider_id === providerId : true)) ??
    response.cart?.payment_sessions?.[0];

  const session = direct ?? fromCart;
  if (!session) throw new Error("Medusa Store API nao retornou payment session.");
  return adaptMedusaPaymentSession(session);
}

export async function initiatePaymentSession(cartId: string, providerId: string): Promise<StorePaymentSession> {
  const response = await medusaStoreFetch<MedusaPaymentSessionResponse>(`/store/carts/${cartId}/payment-sessions`, {
    method: "POST",
    body: {
      provider_id: providerId
    }
  });

  return sessionFromResponse(response, providerId);
}

export async function selectPaymentProvider(cartId: string, providerId: string): Promise<StorePaymentSession> {
  const response = await medusaStoreFetch<MedusaPaymentSessionResponse>(`/store/carts/${cartId}/payment-session`, {
    method: "POST",
    body: {
      provider_id: providerId
    }
  });

  return sessionFromResponse(response, providerId);
}

export async function getPaymentStatus(cartId: string): Promise<StorePaymentSession | undefined> {
  const response = await medusaStoreFetch<MedusaPaymentSessionResponse>(`/store/carts/${cartId}`, {
    next: { revalidate: 0 }
  });

  try {
    return sessionFromResponse(response);
  } catch {
    return undefined;
  }
}

export async function completeCart(cartId: string): Promise<{ type?: "cart" | "order"; cart?: StoreCart; order?: unknown; data?: unknown }> {
  const response = await medusaStoreFetch<MedusaCartCompleteResponse>(`/store/carts/${cartId}/complete`, {
    method: "POST"
  });

  return {
    type: response.type,
    cart: response.cart ? adaptMedusaCart(response.cart) : undefined,
    order: response.order,
    data: response.data
  };
}
