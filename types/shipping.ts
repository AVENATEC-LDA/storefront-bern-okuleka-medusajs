import type { MoneyAmount } from "@/types/storefront";

export type ShippingMethod = {
  id: string;
  providerId: "luanda-delivery" | "pickup" | "national-delivery";
  name: string;
  description: string;
  amount: number;
  currencyCode: string;
  price: MoneyAmount;
  enabled: boolean;
  regions: string[];
  estimatedDelivery?: string;
};

export type ShippingAddressInput = {
  countryCode: string;
  province: string;
  municipality: string;
  neighborhood: string;
  streetReference: string;
  phone: string;
};
