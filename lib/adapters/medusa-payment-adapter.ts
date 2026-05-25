import type { StorePaymentSession, StorePaymentStatus } from "@/types/payment";

export type MedusaPaymentSession = {
  id: string;
  cart_id?: string | null;
  provider_id?: string | null;
  status?: string | null;
  amount?: number | null;
  currency_code?: string | null;
  data?: Record<string, unknown> | null;
  created_at?: string | null;
  updated_at?: string | null;
};

function status(value?: string | null): StorePaymentStatus {
  if (
    value === "pending" ||
    value === "processing" ||
    value === "authorized" ||
    value === "paid" ||
    value === "failed" ||
    value === "cancelled" ||
    value === "expired" ||
    value === "requires_more" ||
    value === "requires_action" ||
    value === "canceled"
  ) {
    return value;
  }

  return "pending";
}

function nextAction(providerId: string): StorePaymentSession["nextAction"] {
  if (providerId === "reference") return "show_reference";
  if (providerId === "multicaixa-express" || providerId === "unitel-money" || providerId === "payd-money") return "wait_for_confirmation";
  return "manual_review";
}

export function adaptMedusaPaymentSession(session: MedusaPaymentSession): StorePaymentSession {
  const providerId = session.provider_id ?? "unknown";
  const currencyCode = session.currency_code?.toUpperCase();
  const reference = session.data?.reference;

  return {
    id: session.id,
    cartId: session.cart_id ?? undefined,
    providerId,
    status: status(session.status),
    amount:
      typeof session.amount === "number" && currencyCode
        ? {
            amount: session.amount,
            currencyCode
          }
        : undefined,
    currencyCode,
    data: session.data ?? undefined,
    reference: typeof reference === "string" ? reference : undefined,
    nextAction: nextAction(providerId),
    createdAt: session.created_at ?? undefined,
    updatedAt: session.updated_at ?? undefined
  };
}
