import type { MoneyAmount } from "@/types/storefront";

export type PaymentStatus = "pending" | "processing" | "authorized" | "paid" | "failed" | "cancelled" | "expired";
export type StorePaymentStatus = PaymentStatus | "requires_more" | "requires_action" | "canceled";

export type PaymentMethod = {
  id: string;
  providerId: "multicaixa-express" | "reference" | "unitel-money" | "payd-money" | "bank-transfer" | "manual-confirmation" | "cash-on-delivery";
  name: string;
  description: string;
  enabled: boolean;
  asynchronous: boolean;
  requiresPhone?: boolean;
  instructions?: string;
  minAmount?: MoneyAmount;
  maxAmount?: MoneyAmount;
};

export type PaymentSession = {
  id: string;
  cartId: string;
  methodId: string;
  status: PaymentStatus;
  amount: MoneyAmount;
  reference?: string;
  expiresAt?: string;
  nextAction?: "wait_for_confirmation" | "show_reference" | "manual_review" | "none";
};

export type StorePaymentProvider = {
  id: "multicaixa-express" | "reference" | "unitel-money" | "payd-money" | string;
  providerId: string;
  name: string;
  description: string;
  enabled: boolean;
  asynchronous: boolean;
  requiresPhone?: boolean;
  metadata?: Record<string, unknown>;
};

export type StorePaymentSession = {
  id: string;
  cartId?: string;
  providerId: string;
  status: StorePaymentStatus;
  amount?: MoneyAmount;
  currencyCode?: string;
  data?: Record<string, unknown>;
  reference?: string;
  nextAction?: "wait_for_confirmation" | "show_reference" | "manual_review" | "none";
  createdAt?: string;
  updatedAt?: string;
};

export type CheckoutState = {
  cartId?: string;
  orderId?: string;
  paymentSessionId?: string;
  paymentStatus: PaymentStatus;
  message?: string;
};
