import type { MoneyAmount } from "@/types/storefront";

export function formatPrice(value: number) {
  try {
    if (typeof Intl !== "undefined" && Intl.NumberFormat) {
      return new Intl.NumberFormat("pt-AO", {
        style: "currency",
        currency: "AOA",
        maximumFractionDigits: 0
      }).format(value);
    }
  } catch {
    // Fallback below covers browsers with incomplete Intl currency support.
  }

  return `${Math.round(value).toLocaleString?.("pt-AO") ?? Math.round(value)} Kz`;
}

export function formatMoney(value: MoneyAmount) {
  return formatPrice(value.amount);
}

export function discountPercent(price: number, compareAtPrice?: number) {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function discountPercentFromMoney(price: MoneyAmount, compareAtPrice?: MoneyAmount) {
  return discountPercent(price.amount, compareAtPrice?.amount);
}
