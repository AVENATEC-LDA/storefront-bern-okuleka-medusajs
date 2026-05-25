import type { PaymentSession, PaymentStatus } from "@/types/payment";
import type { StoreCart } from "@/types/storefront";

export function createMockPaymentSession(cart: StoreCart, methodId: string): PaymentSession {
  const reference = `BO${Date.now().toString().slice(-8)}`;
  return {
    id: `ps_${reference.toLowerCase()}`,
    cartId: cart.id,
    methodId,
    status: "pending",
    amount: cart.total,
    reference,
    expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    nextAction: methodId === "cash-on-delivery" ? "none" : methodId === "reference" ? "show_reference" : "wait_for_confirmation"
  };
}

export async function checkMockPaymentStatus(session: PaymentSession): Promise<PaymentStatus> {
  await new Promise((resolve) => window.setTimeout(resolve, 500));
  if (session.methodId === "cash-on-delivery") return "authorized";
  if (session.methodId === "manual-confirmation" || session.methodId === "bank-transfer") return "processing";
  return "pending";
}

