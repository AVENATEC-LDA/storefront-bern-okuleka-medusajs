"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Tag, Trash2, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { adaptMockCart } from "@/lib/adapters/cart-adapter";
import { formatMoney, formatPrice } from "@/lib/format";
import { canUseMockFallback } from "@/lib/config/storefront";

const validCoupons = {
  BERN10: 0.1,
  OKULEKA15: 0.15
};

export function CartView({ compact = false }: { compact?: boolean }) {
  const { cartId, cart, storeCart, cartError, cartLoading, retryCart, removeFromCart, updateQuantity, clearCart } = useStore();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<keyof typeof validCoupons | null>(null);
  const [deliveryZone, setDeliveryZone] = useState("luanda");

  const cartProducts = useMemo(() => {
    const snapshots = cart.map((line) => line.product).filter((product): product is NonNullable<typeof product> => Boolean(product));
    return snapshots;
  }, [cart]);
  const fallbackCart = useMemo(() => adaptMockCart({ id: cartId, lines: cart, products: cartProducts }), [cart, cartId, cartProducts]);
  const emptyCart = useMemo(() => adaptMockCart({ id: cartId, lines: [], products: [] }), [cartId]);
  const baseCart = storeCart ?? (cartLoading || canUseMockFallback() ? fallbackCart : emptyCart);
  const lines = baseCart.items;
  const subtotal = baseCart.subtotal.amount;
  const discountRate = appliedCoupon ? validCoupons[appliedCoupon] : 0;
  const localDiscount = Math.round(subtotal * discountRate);
  const localShipping = subtotal === 0 ? 0 : deliveryZone === "luanda" ? 2500 : deliveryZone === "provincia" ? 5500 : 0;
  const discount = storeCart ? storeCart.discountTotal.amount : localDiscount;
  const shipping = storeCart ? storeCart.shippingTotal.amount : localShipping;
  const total = storeCart ? storeCart.total.amount : Math.max(subtotal - discount + shipping, 0);
  const freeShippingMissing = Math.max(55000 - subtotal, 0);

  function applyCoupon() {
    const normalized = coupon.trim().toUpperCase() as keyof typeof validCoupons;
    setAppliedCoupon(validCoupons[normalized] ? normalized : null);
  }

  if (cartError && !lines.length) {
    return (
      <div className="rounded-[10px] border border-brand-line p-8 text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-red-50 text-red-700">
          <ShoppingBag size={28} />
        </div>
        <h2 className="mt-5 text-xl font-bold text-brand-ink">Nao foi possivel carregar o carrinho</h2>
        <p className="mt-2 text-sm text-brand-muted">{cartError}</p>
        <button type="button" onClick={retryCart} className="btn-primary mt-5" disabled={cartLoading}>
          {cartLoading ? "A tentar..." : "Tentar novamente"}
        </button>
      </div>
    );
  }

  if (!lines.length) {
    return (
      <div className="rounded-[10px] border border-brand-line p-8 text-center">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-[#fff5f6] text-brand-pink">
          <ShoppingBag size={28} />
        </div>
        <h2 className="mt-5 text-xl font-bold text-brand-ink">Carrinho vazio</h2>
        <p className="mt-2 text-sm text-brand-muted">Adicione produtos para continuar a compra.</p>
        <Link href="/loja" className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-brand-pink px-6 py-3 text-sm font-bold uppercase text-white">
          Ir para loja
          <ArrowRight size={17} />
        </Link>
      </div>
    );
  }

  if (compact) {
    return (
      <CartSummary
        subtotal={subtotal}
        discount={discount}
        shipping={shipping}
        total={total}
        deliveryZone={deliveryZone}
        setDeliveryZone={setDeliveryZone}
      />
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_390px]">
      <section className="min-w-0">
        <div className="mb-4 hidden grid-cols-[1fr_120px_130px_120px_48px] gap-4 rounded-xl bg-brand-blush px-4 py-3 text-xs font-bold uppercase text-brand-muted shadow-inset lg:grid">
          <span>Produto</span>
          <span>Preço</span>
          <span>Quantidade</span>
          <span>Total</span>
          <span />
        </div>

        <div className="space-y-4">
          {lines.map((item) => (
            <article key={item.id} className="surface grid gap-4 p-4 lg:grid-cols-[1fr_120px_130px_120px_48px] lg:items-center">
              <div className="grid grid-cols-[92px_1fr] gap-4">
                <div className="relative size-[92px] overflow-hidden rounded-md bg-brand-soft">
                  <Image src={item.thumbnail?.url ?? "/assets/images/products/1.jpg"} alt={item.thumbnail?.alt ?? item.title} fill sizes="92px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <Link href={`/produtos/${item.handle}`} className="line-clamp-2 font-semibold text-brand-ink hover:text-brand-hover">
                    {item.title}
                  </Link>
                  <p className="mt-1 text-sm text-brand-muted">{item.subtitle}</p>
                  <p className="mt-1 text-xs text-brand-muted">Stock: {item.inventoryQuantity ?? 0}</p>
                </div>
              </div>

              <div className="flex items-center justify-between lg:block">
                <span className="text-xs font-bold uppercase text-brand-muted lg:hidden">Preço</span>
                <span className="font-semibold text-brand-ink">{formatMoney(item.unitPrice)}</span>
              </div>

              <div className="flex items-center justify-between lg:block">
                <span className="text-xs font-bold uppercase text-brand-muted lg:hidden">Quantidade</span>
                <div className="flex h-10 w-32 items-center rounded-[10px] border border-brand-line">
                  <button type="button" onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)} className="grid size-10 place-items-center text-brand-muted hover:text-brand-hover">
                    <Minus size={15} />
                  </button>
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(event) => updateQuantity(item.productId, Number(event.target.value), item.variantId)}
                    className="h-10 w-12 border-x border-brand-line text-center text-sm font-semibold outline-none"
                  />
                  <button type="button" onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)} className="grid size-10 place-items-center text-brand-muted hover:text-brand-hover">
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between lg:block">
                <span className="text-xs font-bold uppercase text-brand-muted lg:hidden">Total</span>
                <span className="font-bold text-brand-pink">{formatMoney(item.total)}</span>
              </div>

              <button type="button" onClick={() => removeFromCart(item.productId, item.variantId)} className="grid size-10 place-items-center rounded-[10px] border border-brand-line text-brand-muted hover:border-brand-hover hover:text-brand-hover">
                <Trash2 size={18} />
              </button>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/loja" className="btn-secondary">
            Continuar comprando
          </Link>
          <button type="button" onClick={clearCart} className="btn-secondary text-brand-muted">
            Limpar carrinho
          </button>
        </div>
      </section>

      <aside className="space-y-5">
        <div className="surface p-5">
          <h2 className="mb-4 text-lg font-bold text-brand-ink">Cupom</h2>
          <div className="flex gap-2">
            <input
              value={coupon}
              onChange={(event) => setCoupon(event.target.value)}
              placeholder="BERN10"
              className="h-11 min-w-0 rounded-[10px] border border-brand-line px-3 text-sm uppercase outline-none focus:border-brand-pink"
            />
            <button type="button" onClick={applyCoupon} className="rounded-[10px] bg-brand-ink px-4 text-sm font-bold uppercase text-white hover:bg-brand-hover">
              Aplicar
            </button>
          </div>
          {appliedCoupon ? (
            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-[#31966a]">
              <Tag size={16} />
              Cupom {appliedCoupon} aplicado.
            </p>
          ) : coupon ? (
            <p className="mt-3 text-sm text-brand-muted">Cupões disponíveis para teste: BERN10 ou OKULEKA15.</p>
          ) : null}
        </div>

        <CartSummary
          subtotal={subtotal}
          discount={discount}
          shipping={shipping}
          total={total}
          deliveryZone={deliveryZone}
          setDeliveryZone={setDeliveryZone}
        />

        <div className="surface-soft p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-brand-ink">
            <Truck className="text-brand-pink" size={20} />
            Entrega grátis
          </div>
          {freeShippingMissing > 0 ? (
            <>
              <p className="text-sm text-brand-muted">Faltam {formatPrice(freeShippingMissing)} para entrega grátis em campanhas selecionadas.</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-soft">
                <div className="h-full rounded-full bg-brand-pink" style={{ width: `${Math.min((subtotal / 55000) * 100, 100)}%` }} />
              </div>
            </>
          ) : (
            <p className="text-sm font-medium text-[#31966a]">Este carrinho já é elegível para campanha de entrega grátis.</p>
          )}
        </div>
      </aside>
    </div>
  );
}

function CartSummary({
  subtotal,
  discount,
  shipping,
  total,
  deliveryZone,
  setDeliveryZone
}: {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  deliveryZone: string;
  setDeliveryZone: (zone: string) => void;
}) {
  return (
    <section className="surface h-fit p-5">
      <h2 className="mb-4 text-lg font-bold text-brand-ink">Resumo do pedido</h2>
      <label className="mb-4 block text-sm font-medium text-brand-ink">
        Zona de entrega
        <select value={deliveryZone} onChange={(event) => setDeliveryZone(event.target.value)} className="mt-2 h-11 w-full rounded-[10px] border border-brand-line px-3 text-sm outline-none focus:border-brand-pink">
          <option value="luanda">Luanda - {formatPrice(2500)}</option>
          <option value="provincia">Províncias - {formatPrice(5500)}</option>
          <option value="pickup">Levantar na loja - {formatPrice(0)}</option>
        </select>
      </label>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-brand-muted"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
        <div className="flex justify-between text-brand-muted"><span>Desconto</span><span>-{formatPrice(discount)}</span></div>
        <div className="flex justify-between text-brand-muted"><span>Entrega</span><span>{formatPrice(shipping)}</span></div>
        <div className="flex justify-between border-t border-brand-line pt-3 text-lg font-bold text-brand-ink"><span>Total</span><span>{formatPrice(total)}</span></div>
      </div>
      <Link href="/checkout" className="btn-primary mt-5 w-full">
        Finalizar compra
        <ArrowRight size={17} />
      </Link>
      <div className="mt-4 grid gap-2 text-xs text-brand-muted">
        <span className="flex items-center gap-2"><ShieldCheck size={15} className="text-brand-pink" /> Pagamento seguro</span>
        <span className="flex items-center gap-2"><Truck size={15} className="text-brand-pink" /> Entrega configurável no checkout</span>
      </div>
    </section>
  );
}
