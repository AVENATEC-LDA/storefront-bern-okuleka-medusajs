"use client";

import { Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { StoreProduct } from "@/types/storefront";
import { useStore } from "@/components/providers/StoreProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { useMiniCart } from "@/components/providers/MiniCartProvider";

export function ProductPurchasePanel({ product }: { product: StoreProduct }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const { showToast } = useToast();
  const { openMiniCart } = useMiniCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [buying, setBuying] = useState(false);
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

  return (
    <div className="mt-7 space-y-6">
      {product.options.map((option) => {
        if (!option.values.length) return null;
        return (
          <div key={option.id}>
            <p className="mb-3 text-sm font-semibold text-brand-ink">{option.title}</p>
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

      <div className="flex flex-col gap-3 sm:flex-row">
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
          onClick={() => {
            addToCart(product.id, quantity, selectedVariant?.id, product);
            openMiniCart();
            showToast({ tone: "success", title: "Produto adicionado ao carrinho", description: product.title });
          }}
          className="btn-primary h-12 flex-1"
        >
          <ShoppingBag size={18} />
          Adicionar ao carrinho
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

      <button
        type="button"
        onClick={() => {
          setBuying(true);
          addToCart(product.id, quantity, selectedVariant?.id, product);
          showToast({ tone: "success", title: "Produto pronto para checkout", description: product.title });
          router.push("/checkout");
        }}
        disabled={buying}
        className="block w-full rounded-lg bg-brand-ink px-6 py-3 text-center text-sm font-bold uppercase text-white shadow-card transition hover:bg-brand-hover hover:shadow-floating disabled:cursor-wait disabled:opacity-70"
      >
        {buying ? "A preparar checkout..." : "Comprar agora"}
      </button>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="surface-soft p-4">
          <Truck className="text-brand-pink" size={22} />
          <p className="mt-2 text-sm font-semibold text-brand-ink">Entrega</p>
          <p className="mt-1 text-xs leading-5 text-brand-muted">{product.deliveryNote ?? "Entrega estimada calculada no checkout."}</p>
        </div>
        <div className="surface-soft p-4">
          <ShieldCheck className="text-brand-pink" size={22} />
          <p className="mt-2 text-sm font-semibold text-brand-ink">Pagamento seguro</p>
          <p className="mt-1 text-xs leading-5 text-brand-muted">Multicaixa, referÃªncia, transferÃªncia e pagamento na entrega.</p>
        </div>
        <div className="surface-soft p-4">
          <Check className="text-brand-pink" size={22} />
          <p className="mt-2 text-sm font-semibold text-brand-ink">Produto verificado</p>
          <p className="mt-1 text-xs leading-5 text-brand-muted">Curadoria BERN OKULEKA com stock controlado.</p>
        </div>
      </div>
    </div>
  );
}
