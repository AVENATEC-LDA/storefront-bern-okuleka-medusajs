import type { CartItem, MoneyAmount, StoreAddress, StoreCart, StoreImage, StoreShippingMethod } from "@/types/storefront";

type MedusaMoneyValue = number | null | undefined;

type MedusaCartAddress = {
  first_name?: string | null;
  last_name?: string | null;
  company?: string | null;
  address_1?: string | null;
  address_2?: string | null;
  city?: string | null;
  province?: string | null;
  postal_code?: string | null;
  country_code?: string | null;
  phone?: string | null;
};

type MedusaCartLineItem = {
  id: string;
  title?: string | null;
  subtitle?: string | null;
  product_id?: string | null;
  variant_id?: string | null;
  product_title?: string | null;
  product_handle?: string | null;
  thumbnail?: string | null;
  quantity?: number | null;
  unit_price?: MedusaMoneyValue;
  compare_at_unit_price?: MedusaMoneyValue;
  subtotal?: MedusaMoneyValue;
  total?: MedusaMoneyValue;
  variant?: {
    id?: string | null;
    title?: string | null;
    sku?: string | null;
    inventory_quantity?: number | null;
    options?: { value?: string | null; option?: { title?: string | null } | null }[] | null;
  } | null;
  product?: {
    id?: string | null;
    title?: string | null;
    handle?: string | null;
    thumbnail?: string | null;
  } | null;
  metadata?: Record<string, unknown> | null;
};

type MedusaCartShippingMethod = {
  id: string;
  name?: string | null;
  amount?: MedusaMoneyValue;
  data?: Record<string, unknown> | null;
};

export type MedusaStoreCart = {
  id: string;
  region_id?: string | null;
  currency_code?: string | null;
  email?: string | null;
  items?: MedusaCartLineItem[] | null;
  subtotal?: MedusaMoneyValue;
  discount_total?: MedusaMoneyValue;
  shipping_total?: MedusaMoneyValue;
  tax_total?: MedusaMoneyValue;
  total?: MedusaMoneyValue;
  shipping_address?: MedusaCartAddress | null;
  billing_address?: MedusaCartAddress | null;
  shipping_methods?: MedusaCartShippingMethod[] | null;
  payment_provider_id?: string | null;
  metadata?: Record<string, unknown> | null;
};

function money(amount: MedusaMoneyValue, currencyCode?: string | null): MoneyAmount {
  return { amount: amount ?? 0, currencyCode: currencyCode?.toUpperCase() ?? "AOA" };
}

function image(url?: string | null, alt?: string): StoreImage | undefined {
  return url ? { url, alt } : undefined;
}

function address(address?: MedusaCartAddress | null): StoreAddress | undefined {
  if (!address?.address_1 || !address.city || !address.country_code) return undefined;

  return {
    firstName: address.first_name ?? undefined,
    lastName: address.last_name ?? undefined,
    company: address.company ?? undefined,
    address1: address.address_1,
    address2: address.address_2 ?? undefined,
    city: address.city,
    province: address.province ?? undefined,
    postalCode: address.postal_code ?? undefined,
    countryCode: address.country_code,
    phone: address.phone ?? undefined
  };
}

function lineOptions(item: MedusaCartLineItem): Record<string, string> | undefined {
  const options = item.variant?.options;
  if (!options?.length) return undefined;

  return options.reduce<Record<string, string>>((acc, option) => {
    const key = option.option?.title ?? "Opcao";
    if (option.value) acc[key.toLowerCase()] = option.value;
    return acc;
  }, {});
}

function lineItem(item: MedusaCartLineItem, currencyCode: string): CartItem {
  const title = item.product_title ?? item.product?.title ?? item.title ?? "Produto";
  const thumbnail = image(item.thumbnail ?? item.product?.thumbnail, title);
  const unitPrice = money(item.unit_price, currencyCode);
  const quantity = item.quantity ?? 1;

  return {
    id: item.id,
    productId: item.product_id ?? item.product?.id ?? item.id,
    variantId: item.variant_id ?? item.variant?.id ?? item.id,
    title,
    subtitle: item.subtitle ?? item.variant?.title ?? undefined,
    handle: item.product_handle ?? item.product?.handle ?? item.product_id ?? item.id,
    thumbnail,
    quantity,
    unitPrice,
    compareAtPrice: typeof item.compare_at_unit_price === "number" && item.compare_at_unit_price > unitPrice.amount ? money(item.compare_at_unit_price, currencyCode) : undefined,
    total: money(item.total ?? item.subtotal ?? unitPrice.amount * quantity, currencyCode),
    options: lineOptions(item),
    inventoryQuantity: item.variant?.inventory_quantity ?? undefined,
    metadata: item.metadata ?? undefined
  };
}

function shippingMethod(method: MedusaCartShippingMethod, currencyCode: string): StoreShippingMethod {
  const amount = method.amount ?? 0;

  return {
    id: method.id,
    name: method.name ?? "Metodo de entrega",
    amount,
    currencyCode,
    price: money(amount, currencyCode),
    description: typeof method.data?.description === "string" ? method.data.description : undefined,
    providerId: typeof method.data?.provider_id === "string" ? method.data.provider_id : undefined,
    metadata: method.data ?? undefined
  };
}

export function adaptMedusaCart(cart: MedusaStoreCart): StoreCart {
  const currencyCode = cart.currency_code?.toUpperCase() ?? "AOA";

  return {
    id: cart.id,
    regionId: cart.region_id ?? undefined,
    currencyCode,
    email: cart.email ?? undefined,
    items: (cart.items ?? []).map((item) => lineItem(item, currencyCode)),
    subtotal: money(cart.subtotal, currencyCode),
    discountTotal: money(cart.discount_total, currencyCode),
    shippingTotal: money(cart.shipping_total, currencyCode),
    taxTotal: money(cart.tax_total, currencyCode),
    total: money(cart.total, currencyCode),
    shippingAddress: address(cart.shipping_address),
    billingAddress: address(cart.billing_address),
    shippingMethods: cart.shipping_methods?.map((method) => shippingMethod(method, currencyCode)),
    paymentProviderId: cart.payment_provider_id ?? undefined,
    metadata: cart.metadata ?? undefined
  };
}
