"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { StoreProduct } from "@/types/storefront";
import { useStore } from "@/components/providers/StoreProvider";

export function AddToCartPanel({ product }: { product: StoreProduct }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(product.id);
  const defaultVariantId = product.variants[0]?.id;

  return (
    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
      <div className="flex h-12 w-32 items-center justify-between rounded-[10px] border border-brand-line px-3">
        <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="text-xl text-brand-muted">-</button>
        <span className="font-semibold text-brand-ink">{quantity}</span>
        <button type="button" onClick={() => setQuantity((value) => value + 1)} className="text-xl text-brand-muted">+</button>
      </div>
      <button
        type="button"
        onClick={() => addToCart(product.id, quantity, defaultVariantId, product)}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-brand-pink px-6 text-sm font-bold uppercase text-white transition hover:bg-brand-hover"
      >
        <ShoppingBag size={18} />
        Adicionar ao carrinho
      </button>
      <button
        type="button"
        onClick={() => toggleWishlist(product.id)}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-brand-line px-5 text-sm font-bold uppercase text-brand-ink transition hover:border-brand-hover hover:text-brand-hover"
      >
        <Heart size={18} fill={wished ? "currentColor" : "none"} />
        Wishlist
      </button>
    </div>
  );
}
