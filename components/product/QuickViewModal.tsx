"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, ShoppingBag, X, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { StoreProduct } from "@/types/storefront";
import { formatMoney } from "@/lib/format";
import { Rating } from "@/components/product/Rating";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { useMiniCart } from "@/components/providers/MiniCartProvider";

type QuickViewModalProps = {
  product: StoreProduct;
  open: boolean;
  onClose: () => void;
};

export function QuickViewModal({ product, open, onClose }: QuickViewModalProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const { showToast } = useToast();
  const { openMiniCart } = useMiniCart();
  const images = product.images.length ? product.images : [product.thumbnail];
  const [activeImage, setActiveImage] = useState(images[0]);
  const [quantity, setQuantity] = useState(1);
  const initialVariants = useMemo(() => {
    return product.options.reduce<Record<string, string>>((selected, option) => {
      if (option.values[0]) selected[option.id] = option.values[0];
      return selected;
    }, {});
  }, [product.options]);
  const [selectedVariants, setSelectedVariants] = useState(initialVariants);
  const wished = isWishlisted(product.id);
  const selectedVariant =
    product.variants.find((variant) =>
      Object.entries(variant.options).every(([key, value]) => selectedVariants[key] === value)
    ) ?? product.variants[0];

  useEffect(() => {
    setActiveImage(images[0]);
    setQuantity(1);
    setSelectedVariants(initialVariants);
  }, [images, initialVariants, product.id]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, open]);

  if (!open) return null;

  function buyNow() {
    addToCart(product.id, quantity, selectedVariant?.id, product);
    showToast({ tone: "success", title: "Produto pronto para checkout", description: product.title });
    onClose();
    router.push("/checkout");
  }

  function addAndStay() {
    addToCart(product.id, quantity, selectedVariant?.id, product);
    openMiniCart();
    showToast({ tone: "success", title: "Produto adicionado ao carrinho", description: product.title });
  }

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/55 p-3 backdrop-blur-sm">
      <button type="button" aria-label="Fechar quick view" className="absolute inset-0" onClick={onClose} />
      <article className="relative max-h-[92dvh] w-full max-w-5xl animate-[modal-in_0.22s_ease-out] overflow-y-auto rounded-2xl bg-white shadow-modal">
        <button
          type="button"
          aria-label="Fechar"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-[10px] bg-white text-brand-ink shadow-soft transition hover:text-brand-hover"
        >
          <X size={20} />
        </button>

        <div className="grid gap-6 p-5 md:grid-cols-[0.9fr_1.1fr] md:p-7">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-xl border border-brand-line bg-brand-soft shadow-card">
              <Image src={activeImage.url} alt={activeImage.alt ?? product.title} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" priority={false} />
            </div>
            {images.length > 1 ? (
              <div className="has-scrollbar mt-3 flex gap-3 overflow-x-auto pb-1">
                {images.map((image, index) => (
                  <button
                    key={`${image.url}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(image)}
                    className={`relative size-16 shrink-0 overflow-hidden rounded-[10px] border ${
                      activeImage.url === image.url ? "border-brand-pink" : "border-brand-line"
                    }`}
                  >
                    <Image src={image.url} alt={image.alt ?? `${product.title} ${index + 1}`} fill sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="flex flex-col">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#fff5f6] px-3 py-1 text-xs font-semibold uppercase text-brand-pink">{product.categoryName}</span>
              {product.badge ? <span className="rounded bg-brand-pink px-3 py-1 text-xs font-semibold uppercase text-white">{product.badge}</span> : null}
            </div>

            <h2 className="pr-8 text-2xl font-bold leading-tight text-brand-ink">{product.title}</h2>
            <p className="mt-2 text-sm text-brand-muted">Marca: <b className="text-brand-ink">{product.brand}</b></p>
            <div className="mt-3 flex items-center gap-3">
              <Rating value={product.rating} />
              <span className="text-sm text-brand-muted">({product.rating ?? 0}.0) 12 avaliações</span>
            </div>
            <div className="mt-4 flex items-end gap-3">
              <span className="text-2xl font-bold text-brand-ink">{formatMoney(product.price)}</span>
              {product.compareAtPrice ? <del className="text-brand-muted">{formatMoney(product.compareAtPrice)}</del> : null}
            </div>

            <p className="mt-4 text-sm leading-7 text-brand-muted">
              {product.description ?? "Produto selecionado para a curadoria BERN OKULEKA."}
            </p>
            <p className="mt-3 text-sm text-brand-muted">Stock disponível: <b className="text-brand-ink">{selectedVariant?.inventoryQuantity ?? 0}</b></p>

            <div className="mt-5 space-y-4">
              {product.options.map((option) => {
                if (!option.values.length) return null;
                return (
                  <div key={option.id}>
                    <p className="mb-2 text-sm font-semibold text-brand-ink">{option.title}</p>
                    <div className="flex flex-wrap gap-2">
                      {option.values.map((value) => {
                        const selected = selectedVariants[option.id] === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setSelectedVariants((current) => ({ ...current, [option.id]: value }))}
                            className={`rounded-[10px] border px-4 py-2 text-sm font-medium transition ${
                              selected ? "border-brand-pink bg-[#fff5f6] text-brand-pink" : "border-brand-line text-brand-muted hover:border-brand-hover hover:text-brand-hover"
                            }`}
                          >
                            {value}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-brand-line bg-white pt-4 sm:flex-row md:sticky md:bottom-0">
              <div className="flex h-12 w-36 items-center justify-between rounded-[10px] border border-brand-line">
                <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="grid size-12 place-items-center text-brand-muted hover:text-brand-hover">
                  <Minus size={16} />
                </button>
                <span className="font-semibold text-brand-ink">{quantity}</span>
                <button type="button" onClick={() => setQuantity((value) => value + 1)} className="grid size-12 place-items-center text-brand-muted hover:text-brand-hover">
                  <Plus size={16} />
                </button>
              </div>
              <button
                type="button"
                onClick={addAndStay}
                className="btn-primary h-12 flex-1"
              >
                <ShoppingBag size={18} />
                Adicionar
              </button>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={buyNow}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-ink px-5 text-sm font-bold uppercase text-white shadow-card transition hover:bg-brand-hover hover:shadow-floating"
              >
                <Zap size={18} />
                Comprar agora
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleWishlist(product.id);
                  showToast({
                    tone: "success",
                    title: wished ? "Removido da wishlist" : "Adicionado à wishlist",
                    description: product.title
                  });
                }}
                className="btn-secondary h-12"
              >
                <Heart size={18} fill={wished ? "currentColor" : "none"} />
                Wishlist
              </button>
            </div>

            <Link href={`/produtos/${product.handle}`} onClick={onClose} className="mt-4 text-center text-sm font-semibold text-brand-pink transition hover:text-brand-hover">
              Ver página completa do produto
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
