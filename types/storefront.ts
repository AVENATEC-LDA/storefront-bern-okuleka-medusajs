import type { PaymentStatus } from "@/types/payment";

export type MoneyAmount = {
  amount: number;
  currencyCode: string;
};

export type StoreImage = {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
};

export type ProductVariant = {
  id: string;
  title: string;
  sku?: string;
  inventoryQuantity?: number;
  allowBackorder?: boolean;
  manageInventory?: boolean;
  options: Record<string, string>;
  price: MoneyAmount;
  compareAtPrice?: MoneyAmount;
  metadata?: Record<string, unknown>;
};

export type StoreCategory = {
  id: string;
  name: string;
  handle: string;
  description?: string;
  image?: StoreImage;
  icon?: StoreImage;
  productCount?: number;
  parentId?: string | null;
  children?: StoreCategory[];
};

export type StoreRegion = {
  id: string;
  name: string;
  currencyCode: string;
  countryCodes: string[];
  taxRate?: number;
  metadata?: Record<string, unknown>;
};

export type StoreCollection = {
  id: string;
  title: string;
  handle: string;
  description?: string;
  image?: StoreImage;
  productsCount?: number;
};

export type StoreProduct = {
  id: string;
  title: string;
  handle: string;
  subtitle?: string;
  description?: string;
  brand?: string;
  category?: StoreCategory;
  categoryName: string;
  collection?: StoreCollection;
  thumbnail: StoreImage;
  hoverImage?: StoreImage;
  images: StoreImage[];
  variants: ProductVariant[];
  options: { id: string; title: string; values: string[] }[];
  price: MoneyAmount;
  compareAtPrice?: MoneyAmount;
  rating?: number;
  reviewCount?: number;
  badge?: "sale" | "new" | "hot";
  benefits?: string[];
  usage?: string[];
  ingredients?: string;
  deliveryNote?: string;
  metadata?: Record<string, unknown>;
};

export type CartItem = {
  id: string;
  productId: string;
  variantId: string;
  title: string;
  subtitle?: string;
  handle: string;
  thumbnail?: StoreImage;
  quantity: number;
  unitPrice: MoneyAmount;
  compareAtPrice?: MoneyAmount;
  total: MoneyAmount;
  options?: Record<string, string>;
  inventoryQuantity?: number;
  metadata?: Record<string, unknown>;
};

export type StoreAddress = {
  firstName?: string;
  lastName?: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  province?: string;
  postalCode?: string;
  countryCode: string;
  phone?: string;
};

export type StoreShippingMethod = {
  id: string;
  name: string;
  description?: string;
  amount: number;
  currencyCode: string;
  price: MoneyAmount;
  providerId?: string;
  metadata?: Record<string, unknown>;
};

export type StoreCart = {
  id: string;
  regionId?: string;
  currencyCode: string;
  email?: string;
  items: CartItem[];
  subtotal: MoneyAmount;
  discountTotal: MoneyAmount;
  shippingTotal: MoneyAmount;
  taxTotal: MoneyAmount;
  total: MoneyAmount;
  shippingAddress?: StoreAddress;
  billingAddress?: StoreAddress;
  shippingMethods?: StoreShippingMethod[];
  paymentProviderId?: string;
  metadata?: Record<string, unknown>;
};

export type StoreCustomer = {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  billingAddress?: StoreAddress;
  shippingAddresses?: StoreAddress[];
  metadata?: Record<string, unknown>;
};

export type StoreOrder = {
  id: string;
  displayId?: string | number;
  email: string;
  status: string;
  paymentStatus?: PaymentStatus;
  fulfillmentStatus?: string;
  currencyCode: string;
  items: CartItem[];
  subtotal: MoneyAmount;
  shippingTotal: MoneyAmount;
  taxTotal: MoneyAmount;
  discountTotal: MoneyAmount;
  total: MoneyAmount;
  shippingAddress?: StoreAddress;
  billingAddress?: StoreAddress;
  createdAt: string;
  metadata?: Record<string, unknown>;
};
