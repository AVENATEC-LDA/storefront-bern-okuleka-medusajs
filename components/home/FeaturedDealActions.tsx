"use client";

import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { useMiniCart } from "@/components/providers/MiniCartProvider";
import type { StoreProduct } from "@/types/storefront";

export function FeaturedDealActions({ productId, products }: { productId: string; products: StoreProduct[] }) {
  const { addToCart } = useStore();
  const { showToast } = useToast();
  const { openMiniCart } = useMiniCart();
  const product = products.find((item) => item.id === productId);

  return (
    <button
      type="button"
      onClick={() => {
        addToCart(productId, 1, product?.variants[0]?.id, product);
        openMiniCart();
        showToast({ tone: "success", title: "Produto adicionado ao carrinho", description: product?.title });
      }}
      className="btn-primary mt-6 w-fit"
    >
      Adicionar ao carrinho
    </button>
  );
}
