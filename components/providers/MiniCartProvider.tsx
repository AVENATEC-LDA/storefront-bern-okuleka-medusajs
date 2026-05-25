"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { adaptMockCart } from "@/lib/adapters/cart-adapter";
import { formatMoney } from "@/lib/format";
import { useStore } from "@/components/providers/StoreProvider";
import { canUseMockFallback } from "@/lib/config/storefront";

type MiniCartContextValue = {
  openMiniCart: () => void;
};

const MiniCartContext = createContext<MiniCartContextValue | null>(null);

export function MiniCartProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { cartId, cart, storeCart, cartCount, cartError, cartLoading, retryCart, updateQuantity, removeFromCart } = useStore();

  const cartProducts = useMemo(() => {
    const snapshots = cart.map((line) => line.product).filter((product): product is NonNullable<typeof product> => Boolean(product));
    return snapshots;
  }, [cart]);
  const fallbackCart = useMemo(() => adaptMockCart({ id: cartId, lines: cart, products: cartProducts }), [cart, cartId, cartProducts]);
  const emptyCart = useMemo(() => adaptMockCart({ id: cartId, lines: [], products: [] }), [cartId]);
  const activeCart = storeCart ?? (cartLoading || canUseMockFallback() ? fallbackCart : emptyCart);
  const lines = activeCart.items;

  const openMiniCart = useCallback(() => setOpen(true), []);
  const value = useMemo(() => ({ openMiniCart }), [openMiniCart]);

  return (
    <MiniCartContext.Provider value={value}>
      {children}
      <div className={`fixed inset-0 z-[80] transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
        <button
          type="button"
          aria-label="Fechar carrinho"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/45 transition ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside className={`absolute right-0 top-0 flex h-dvh w-[390px] max-w-[92vw] flex-col bg-brand-cream shadow-modal transition duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between border-b border-brand-line p-5">
            <div>
              <h2 className="text-lg font-bold text-brand-ink">Carrinho</h2>
              <p className="text-sm text-brand-muted">{cartCount} item(ns)</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-[10px] border border-brand-line text-brand-muted hover:text-brand-hover">
              <X size={18} />
            </button>
          </div>

          {cartError && !lines.length ? (
            <div className="grid flex-1 place-items-center p-6 text-center">
              <div>
                <div className="mx-auto grid size-16 place-items-center rounded-full bg-red-50 text-red-700">
                  <ShoppingBag size={28} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-ink">Carrinho indisponivel</h3>
                <p className="mt-2 text-sm text-brand-muted">{cartError}</p>
                <button type="button" onClick={retryCart} className="btn-primary mt-5" disabled={cartLoading}>
                  {cartLoading ? "A tentar..." : "Tentar novamente"}
                </button>
              </div>
            </div>
          ) : lines.length ? (
            <>
              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-5">
                {lines.map((item) => (
                  <article key={item.id} className="surface grid grid-cols-[72px_1fr] gap-3 p-3">
                    <div className="relative size-[72px] overflow-hidden rounded-md bg-brand-soft">
                      <Image src={item.thumbnail?.url ?? "/assets/images/products/1.jpg"} alt={item.thumbnail?.alt ?? item.title} fill sizes="72px" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <Link href={`/produtos/${item.handle}`} onClick={() => setOpen(false)} className="line-clamp-2 text-sm font-semibold text-brand-ink">
                        {item.title}
                      </Link>
                      <p className="mt-1 text-xs text-brand-muted">{formatMoney(item.unitPrice)}</p>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="flex h-9 items-center rounded-[10px] border border-brand-line">
                          <button type="button" onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)} className="grid size-9 place-items-center text-brand-muted hover:text-brand-hover">
                            <Minus size={15} />
                          </button>
                          <span className="grid h-9 w-10 place-items-center border-x border-brand-line text-sm font-semibold text-brand-ink">{item.quantity}</span>
                          <button type="button" onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)} className="grid size-9 place-items-center text-brand-muted hover:text-brand-hover">
                            <Plus size={15} />
                          </button>
                        </div>
                        <button type="button" onClick={() => removeFromCart(item.productId, item.variantId)} className="grid size-9 place-items-center rounded-[10px] border border-brand-line text-brand-muted hover:text-brand-hover">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="border-t border-brand-line p-5">
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-brand-muted">Subtotal</span>
                  <span className="text-lg font-bold text-brand-ink">{formatMoney(activeCart.subtotal)}</span>
                </div>
                <div className="grid gap-3">
                  <Link href="/checkout" onClick={() => setOpen(false)} className="btn-primary">
                    Finalizar compra
                  </Link>
                  <Link href="/carrinho" onClick={() => setOpen(false)} className="btn-secondary">
                    Ver carrinho
                  </Link>
                </div>
              </div>
            </>
          ) : (
            <div className="grid flex-1 place-items-center p-6 text-center">
              <div>
                <div className="mx-auto grid size-16 place-items-center rounded-full bg-brand-soft text-brand-pink">
                  <ShoppingBag size={28} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-ink">Carrinho vazio</h3>
                <p className="mt-2 text-sm text-brand-muted">Adicione produtos para continuar.</p>
                <Link href="/loja" onClick={() => setOpen(false)} className="btn-primary mt-5">
                  Ir para loja
                </Link>
              </div>
            </div>
          )}
        </aside>
      </div>
    </MiniCartContext.Provider>
  );
}

export function useMiniCart() {
  const context = useContext(MiniCartContext);
  if (!context) throw new Error("useMiniCart must be used within MiniCartProvider");
  return context;
}
