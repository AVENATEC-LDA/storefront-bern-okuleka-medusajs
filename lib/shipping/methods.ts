import type { ShippingMethod } from "@/types/shipping";
import { createMoneyAmount } from "@/lib/adapters/product-adapter";

export const shippingMethods: ShippingMethod[] = [
  {
    id: "luanda-delivery",
    providerId: "luanda-delivery",
    name: "Entrega em Luanda",
    description: "Entrega em Luanda entre 24h e 48h apos confirmacao.",
    amount: 2500,
    currencyCode: "AOA",
    price: createMoneyAmount(2500),
    enabled: true,
    regions: ["Luanda"],
    estimatedDelivery: "24h-48h"
  },
  {
    id: "pickup",
    providerId: "pickup",
    name: "Levantamento",
    description: "Recolha em Kilamba, Centralidade KK 5000, Bloco C.",
    amount: 0,
    currencyCode: "AOA",
    price: createMoneyAmount(0),
    enabled: true,
    regions: ["Luanda"],
    estimatedDelivery: "Apos confirmacao"
  },
  {
    id: "national-delivery",
    providerId: "national-delivery",
    name: "Entrega nacional futura",
    description: "Envio para outras provincias por transportadora parceira.",
    amount: 5500,
    currencyCode: "AOA",
    price: createMoneyAmount(5500),
    enabled: true,
    regions: ["Angola"],
    estimatedDelivery: "Sob confirmacao"
  }
];
