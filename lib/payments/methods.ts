import type { PaymentMethod, StorePaymentProvider } from "@/types/payment";

export const paymentProviders: StorePaymentProvider[] = [
  {
    id: "multicaixa-express",
    providerId: "multicaixa-express",
    name: "Multicaixa Express",
    description: "Pagamento assincrono por confirmacao no telemovel.",
    enabled: true,
    asynchronous: true,
    requiresPhone: true,
    metadata: {
      temporary: true,
      gateway: "multicaixa-express"
    }
  },
  {
    id: "reference",
    providerId: "reference",
    name: "Pagamento por referencia",
    description: "Geracao de referencia para pagamento em canal bancario compativel.",
    enabled: true,
    asynchronous: true,
    metadata: {
      temporary: true,
      gateway: "reference"
    }
  },
  {
    id: "unitel-money",
    providerId: "unitel-money",
    name: "Unitel Money",
    description: "Preparado para pagamento via carteira Unitel Money.",
    enabled: true,
    asynchronous: true,
    requiresPhone: true,
    metadata: {
      temporary: true,
      gateway: "unitel-money"
    }
  },
  {
    id: "payd-money",
    providerId: "payd-money",
    name: "PayD Money",
    description: "Preparado para pagamento via PayD Money.",
    enabled: true,
    asynchronous: true,
    requiresPhone: true,
    metadata: {
      temporary: true,
      gateway: "payd-money"
    }
  }
];

export const paymentMethods: PaymentMethod[] = paymentProviders.map((provider) => ({
  id: provider.id,
  providerId: provider.providerId as PaymentMethod["providerId"],
  name: provider.name,
  description: provider.description,
  enabled: provider.enabled,
  asynchronous: provider.asynchronous,
  requiresPhone: provider.requiresPhone,
  instructions:
    provider.id === "reference"
      ? "A referencia ficara disponivel apos preparacao da sessao de pagamento."
      : "A sessao de pagamento sera preparada no Medusa. O gateway real sera ligado na proxima fase."
}));
