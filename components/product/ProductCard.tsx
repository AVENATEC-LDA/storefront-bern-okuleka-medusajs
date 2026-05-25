"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, RefreshCcw, ShoppingBag } from "lucide-react";
import type { StoreProduct } from "@/types/storefront";
import { discountPercentFromMoney, formatMoney } from "@/lib/format";
import { Rating } from "./Rating";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { useQuickView } from "@/components/providers/QuickViewProvider";
import { useMiniCart } from "@/components/providers/MiniCartProvider";

export function ProductCard({ product }: { product: StoreProduct }) {
  const discount = discountPercentFromMoney(product.price, product.compareAtPrice);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const { showToast } = useToast();
  const { openQuickView } = useQuickView();
  const { openMiniCart } = useMiniCart();
  const wished = isWishlisted(product.id);
  const defaultVariantId = product.variants[0]?.id;

  return (
    <article className="interactive-card group overflow-hidden">
      <div className="relative aspect-square overflow-hidden bg-brand-soft">
        {product.badge ? (
          <span className="absolute left-0 top-3 z-10 rounded-r bg-brand-pink px-3 py-1 text-xs font-semibold uppercase text-white">
            {product.badge}
          </span>
        ) : null}
        {discount ? (
          <span className="absolute right-3 top-3 z-10 rounded bg-[#46c389] px-2 py-1 text-xs font-semibold text-white">
            -{discount}%
          </span>
        ) : null}
        <Link href={`/produtos/${product.handle}`} aria-label={product.title}>
          <Image
            src={product.thumbnail.url}
            alt={product.thumbnail.alt ?? product.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            placeholder="empty"
            className={`object-cover transition duration-300 ${product.hoverImage ? "group-hover:opacity-0" : "group-hover:scale-105"}`}
          />
          {product.hoverImage ? (
            <Image
              src={product.hoverImage.url}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              loading="lazy"
              className="object-cover opacity-0 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
            />
          ) : null}
        </Link>
        <div className="absolute right-3 top-12 hidden flex-col gap-2 sm:flex">
          <button
            type="button"
            aria-label="Adicionar à wishlist"
            onClick={() => {
              toggleWishlist(product.id);
              showToast({
                tone: "success",
                title: wished ? "Removido da wishlist" : "Adicionado à wishlist",
                description: product.title
              });
            }}
            className="grid size-9 place-items-center rounded-md border border-brand-line bg-white text-brand-muted transition hover:bg-brand-hover hover:text-white"
          >
            <Heart size={17} fill={wished ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label="Quick view"
            className="grid size-9 place-items-center rounded-md border border-brand-line bg-white text-brand-muted transition hover:bg-brand-hover hover:text-white"
          >
            <Eye size={17} />
          </button>
          <button
            type="button"
            aria-label="Comparar"
            className="grid size-9 place-items-center rounded-md border border-brand-line bg-white text-brand-muted transition hover:bg-brand-hover hover:text-white"
          >
            <RefreshCcw size={17} />
          </button>
          <button
            type="button"
            aria-label="Adicionar ao carrinho"
            onClick={() => {
              addToCart(product.id, 1, defaultVariantId, product);
              openMiniCart();
              showToast({
                tone: "success",
                title: "Produto adicionado ao carrinho",
                description: product.title
              });
            }}
            className="grid size-9 place-items-center rounded-md border border-brand-line bg-white text-brand-muted transition hover:bg-brand-hover hover:text-white"
          >
            <ShoppingBag size={17} />
          </button>
        </div>
      </div>
      <div className="bg-gradient-to-b from-white to-brand-cream/60 p-4">
        <p className="mb-2 text-xs font-medium uppercase tracking-normal text-brand-pink">{product.categoryName}</p>
        <Link href={`/produtos/${product.handle}`} className="line-clamp-2 text-sm text-brand-muted transition hover:text-brand-hover">
          {product.title}
        </Link>
        <div className="mt-2">
          <Rating value={product.rating} />
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="font-bold text-brand-ink">{formatMoney(product.price)}</span>
          {product.compareAtPrice ? (
            <del className="text-sm text-brand-muted">{formatMoney(product.compareAtPrice)}</del>
          ) : null}
        </div>
      </div>
    </article>
  );
}
