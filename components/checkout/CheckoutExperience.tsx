"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, CreditCard, Minus, Plus, ShieldCheck, Trash2, Truck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getStoreCountries } from "@/lib/storefront/locations";
import { useStore } from "@/components/providers/StoreProvider";
import { adaptMockCart } from "@/lib/adapters/cart-adapter";
import { formatMoney } from "@/lib/format";
import { TurnstileWidget } from "@/components/security/TurnstileWidget";
import { useTurnstileVerification } from "@/components/security/useTurnstileVerification";
import { paymentMethods } from "@/lib/payments/methods";
import { createMockPaymentSession } from "@/lib/payments/status";
import { shippingMethods } from "@/lib/shipping/methods";
import type { CheckoutState, StorePaymentSession } from "@/types/payment";
import { canUseMockFallback } from "@/lib/config/storefront";
import { addShippingMethod, listShippingOptions } from "@/lib/medusa/shipping";
import { setCartEmail, setShippingAddress } from "@/lib/medusa/cart";
import { getPaymentStatus, initiatePaymentSession, selectPaymentProvider } from "@/lib/medusa/payments";
import type { StoreAddress, StoreShippingMethod } from "@/types/storefront";

const countries = getStoreCountries();

function checkoutPaymentStatus(status: StorePaymentSession["status"]): CheckoutState["paymentStatus"] {
  if (status === "authorized" || status === "paid" || status === "failed" || status === "cancelled" || status === "expired" || status === "processing") {
    return status;
  }

  if (status === "canceled") return "cancelled";
  return "pending";
}

function detectCountryCode() {
  const timezone =
    typeof Intl !== "undefined" && Intl.DateTimeFormat
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : undefined;
  const locale =
    typeof navigator !== "undefined" && navigator.language
      ? navigator.language.split("-")[1]?.toUpperCase()
      : undefined;

  return (
    (timezone ? countries.find((country) => country.timezoneHints.includes(timezone))?.code : undefined) ??
    countries.find((country) => country.code === locale)?.code ??
    "AO"
  );
}

export function CheckoutExperience() {
  const { cartId, cart, storeCart: medusaCart, cartError, cartLoading, retryCart, syncCart, updateQuantity, removeFromCart, clearCart } = useStore();
  const [countryCode, setCountryCode] = useState("AO");
  const [dialCode, setDialCode] = useState("+244");
  const [paymentMethod, setPaymentMethod] = useState(paymentMethods[0].id);
  const [paymentSession, setPaymentSession] = useState<StorePaymentSession | null>(null);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [shippingMethod, setShippingMethod] = useState(shippingMethods[0].id);
  const [shippingOptions, setShippingOptions] = useState<StoreShippingMethod[]>([]);
  const [shippingLoading, setShippingLoading] = useState(false);
  const [shippingApplying, setShippingApplying] = useState(false);
  const [shippingError, setShippingError] = useState<string | null>(null);
  const [lastAddressKey, setLastAddressKey] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [checkoutState, setCheckoutState] = useState<CheckoutState>({ paymentStatus: "pending" });
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    province: "",
    municipality: "",
    neighborhood: "",
    streetReference: ""
  });
  const { setTurnstileToken, turnstileStatus, verifyTurnstile } = useTurnstileVerification();

  useEffect(() => {
    const detected = detectCountryCode();
    const country = countries.find((item) => item.code === detected) ?? countries.find((item) => item.code === "AO") ?? countries[0];
    setCountryCode("AO");
    setDialCode(country.code === "AO" ? country.dialCode : "+244");
  }, []);

  const fallbackShippingMethods = canUseMockFallback() ? shippingMethods : [];
  const availablePaymentMethods = paymentMethods.filter((method) => method.enabled);
  const availableShippingMethods: StoreShippingMethod[] = shippingOptions.length ? shippingOptions : fallbackShippingMethods;
  const selectedShipping = availableShippingMethods.find((method) => method.id === shippingMethod) ?? availableShippingMethods[0];
  const cartProducts = useMemo(() => {
    const snapshots = cart.map((line) => line.product).filter((product): product is NonNullable<typeof product> => Boolean(product));
    return snapshots;
  }, [cart]);
  const fallbackCart = useMemo(
    () => adaptMockCart({ id: cartId, lines: cart, products: cartProducts, shippingAmount: selectedShipping?.price.amount ?? 0 }),
    [cart, cartId, cartProducts, selectedShipping?.price.amount]
  );
  const emptyCart = useMemo(() => adaptMockCart({ id: cartId, lines: [], products: [] }), [cartId]);
  const storeCart = medusaCart ?? (cartLoading || canUseMockFallback() ? fallbackCart : emptyCart);
  const lines = storeCart.items;
  const deliveryComplete = Boolean(
    customer.name.trim() &&
      customer.email.includes("@") &&
      customer.phone.trim() &&
      customer.province.trim() &&
      customer.municipality.trim() &&
      customer.neighborhood.trim() &&
      customer.streetReference.trim()
  );
  const steps = [
    { label: "Dados", complete: deliveryComplete },
    { label: "Entrega", complete: Boolean(shippingMethod && !shippingError) },
    { label: "Pagamento", complete: Boolean(paymentMethod && !paymentError) },
    { label: "Confirmar", complete: checkoutState.paymentStatus !== "pending" || confirming }
  ];
  const progress = Math.round((steps.filter((step) => step.complete).length / steps.length) * 100);

  function handleCountryChange(value: string) {
    const country = countries.find((item) => item.code === value);
    if (!country) return;
    setCountryCode("AO");
    setDialCode(country.code === "AO" ? country.dialCode : "+244");
  }

  function updateCustomer(field: keyof typeof customer, value: string) {
    setCustomer((current) => ({ ...current, [field]: value }));
  }

  function buildShippingAddress(): StoreAddress {
    const [firstName, ...restName] = customer.name.trim().split(/\s+/);

    return {
      firstName: firstName || customer.name.trim(),
      lastName: restName.join(" ") || undefined,
      address1: customer.streetReference.trim(),
      address2: customer.neighborhood.trim(),
      city: customer.municipality.trim(),
      province: customer.province.trim(),
      countryCode: "AO",
      phone: `${dialCode} ${customer.phone}`.trim()
    };
  }

  async function loadShippingOptions(activeCartId: string, currencyCode: string) {
    setShippingLoading(true);
    setShippingError(null);

    try {
      const options = await listShippingOptions(activeCartId, currencyCode);
      setShippingOptions(options);

      if (!options.length && !canUseMockFallback()) {
        setShippingMethod("");
        setShippingError("Nenhum metodo de entrega disponivel para esta regiao.");
        return;
      }

      if (options.length && !options.some((option) => option.id === shippingMethod)) {
        setShippingMethod(options[0].id);
      }
    } catch {
      if (canUseMockFallback()) {
        setShippingOptions([]);
        setShippingError(null);
      } else {
        setShippingOptions([]);
        setShippingMethod("");
        setShippingError("Nao foi possivel carregar metodos de entrega. Tente novamente.");
      }
    } finally {
      setShippingLoading(false);
    }
  }

  async function selectShippingMethod(methodId: string) {
    setShippingMethod(methodId);

    if (!medusaCart || !shippingOptions.some((option) => option.id === methodId)) return;

    setShippingApplying(true);
    setShippingError(null);

    try {
      const nextCart = await addShippingMethod(medusaCart.id, methodId);
      syncCart(nextCart);
    } catch {
      setShippingError("Nao foi possivel aplicar este metodo de entrega. Tente novamente.");
    } finally {
      setShippingApplying(false);
    }
  }

  async function preparePaymentSession(providerId: string) {
    if (!medusaCart && !canUseMockFallback()) {
      setPaymentError("Carrinho real indisponivel para preparar pagamento.");
      return null;
    }

    setPaymentLoading(true);
    setPaymentError(null);

    try {
      if (!medusaCart) {
        const mock = createMockPaymentSession(storeCart, providerId);
        const nextSession: StorePaymentSession = {
          id: mock.id,
          cartId: mock.cartId,
          providerId: mock.methodId,
          status: mock.status,
          amount: mock.amount,
          reference: mock.reference,
          nextAction: mock.nextAction
        };
        setPaymentSession(nextSession);
        return nextSession;
      }

      let session: StorePaymentSession;
      try {
        session = await initiatePaymentSession(medusaCart.id, providerId);
      } catch {
        session = await selectPaymentProvider(medusaCart.id, providerId);
      }

      const latestSession = (await getPaymentStatus(medusaCart.id)) ?? session;
      setPaymentSession(latestSession);
      return latestSession;
    } catch {
      if (canUseMockFallback()) {
        const mock = createMockPaymentSession(storeCart, providerId);
        const nextSession: StorePaymentSession = {
          id: mock.id,
          cartId: mock.cartId,
          providerId: mock.methodId,
          status: mock.status,
          amount: mock.amount,
          reference: mock.reference,
          nextAction: mock.nextAction
        };
        setPaymentSession(nextSession);
        return nextSession;
      }

      setPaymentSession(null);
      setPaymentError("Nenhum provedor de pagamento disponivel para este carrinho.");
      return null;
    } finally {
      setPaymentLoading(false);
    }
  }

  async function selectPaymentMethod(methodId: string) {
    setPaymentMethod(methodId);
    await preparePaymentSession(methodId);
  }

  useEffect(() => {
    if (!medusaCart || !deliveryComplete) return;

    const addressKey = [
      medusaCart.id,
      customer.name,
      customer.email,
      dialCode,
      customer.phone,
      customer.province,
      customer.municipality,
      customer.neighborhood,
      customer.streetReference
    ].join("|");
    if (addressKey === lastAddressKey) return;

    let cancelled = false;

    async function syncAddressAndShipping() {
      setShippingLoading(true);
      setShippingError(null);

      try {
        const emailCart = await setCartEmail(medusaCart!.id, customer.email.trim());
        const addressCart = await setShippingAddress(emailCart.id, buildShippingAddress());
        if (cancelled) return;
        syncCart(addressCart);
        setLastAddressKey(addressKey);
        await loadShippingOptions(addressCart.id, addressCart.currencyCode);
      } catch {
        if (cancelled) return;
        if (canUseMockFallback()) {
          setShippingError(null);
        } else {
          setShippingOptions([]);
          setShippingMethod("");
          setShippingError("Nao foi possivel validar endereco e entrega no Medusa. Tente novamente.");
        }
      } finally {
        if (!cancelled) setShippingLoading(false);
      }
    }

    syncAddressAndShipping();

    return () => {
      cancelled = true;
    };
  }, [
    customer.email,
    customer.municipality,
    customer.name,
    customer.neighborhood,
    customer.phone,
    customer.province,
    customer.streetReference,
    deliveryComplete,
    dialCode,
    lastAddressKey,
    medusaCart,
    syncCart
  ]);

  async function confirmOrder() {
    setSubmitted(true);
    setCheckoutState({ paymentStatus: "processing" });
    if (!deliveryComplete || !termsAccepted || shippingError || !selectedShipping || paymentError || !paymentMethod) {
      setCheckoutState({
        paymentStatus: "failed",
        message: !termsAccepted
          ? "Aceite os termos para continuar."
          : shippingError || !selectedShipping
            ? "Selecione um metodo de entrega disponivel para continuar."
            : paymentError || !paymentMethod
              ? "Selecione um metodo de pagamento disponivel para continuar."
              : "Preencha todos os dados obrigatorios de entrega."
      });
      return;
    }

    setConfirming(true);
    const turnstileOk = await verifyTurnstile();
    if (!turnstileOk) {
      setCheckoutState({ paymentStatus: "failed", message: "Não foi possível validar a proteção anti-abuso. Tente novamente." });
      setConfirming(false);
      return;
    }

    const session = paymentSession ?? (await preparePaymentSession(paymentMethod));
    if (!session) {
      setCheckoutState({
        cartId: storeCart.id,
        paymentStatus: "failed",
        message: "Nao foi possivel preparar a sessao de pagamento."
      });
      setConfirming(false);
      return;
    }

    setCheckoutState({
      cartId: storeCart.id,
      paymentSessionId: session.id,
      paymentStatus: checkoutPaymentStatus(session.status),
      message: "Sessao de pagamento preparada. O gateway real sera ligado na proxima fase."
    });
    setConfirming(false);
  }

  if (cartError && !lines.length) {
    return (
      <div className="rounded-[10px] border border-brand-line p-8 text-center">
        <h2 className="text-xl font-bold text-brand-ink">Carrinho indisponivel</h2>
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
        <h2 className="text-xl font-bold text-brand-ink">Checkout sem produtos</h2>
        <p className="mt-2 text-sm text-brand-muted">Adicione produtos ao carrinho para continuar.</p>
        <Link href="/loja" className="mt-5 inline-block rounded-[10px] bg-brand-pink px-6 py-3 text-sm font-bold uppercase text-white">
          Ir para loja
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1fr_460px]">
      <div className="space-y-8">
        <section className="surface p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-brand-ink">Progresso do checkout</h2>
            <span className="text-sm font-bold text-brand-pink">{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-brand-soft">
            <div className="h-full rounded-full bg-brand-pink transition-all" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {steps.map((step) => (
              <div key={step.label} className="grid justify-items-center gap-1 text-center">
                <span className={`grid size-8 place-items-center rounded-full border text-xs font-bold ${step.complete ? "border-brand-pink bg-brand-pink text-white" : "border-brand-line text-brand-muted"}`}>
                  {step.complete ? <CheckCircle2 size={16} /> : null}
                </span>
                <span className={`text-xs font-semibold ${step.complete ? "text-brand-pink" : "text-brand-muted"}`}>{step.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="surface p-5">
          <h2 className="mb-5 text-lg font-bold text-brand-ink">Dados do cliente e entrega</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-brand-ink">
              Nome completo
              <input value={customer.name} onChange={(event) => updateCustomer("name", event.target.value)} className={`mt-2 h-11 rounded-[10px] border px-3 text-sm outline-none focus:border-brand-pink ${submitted && !customer.name.trim() ? "border-red-300 bg-red-50" : "border-brand-line"}`} autoComplete="name" />
            </label>
            <label className="text-sm font-medium text-brand-ink">
              Email
              <input type="email" value={customer.email} onChange={(event) => updateCustomer("email", event.target.value)} className={`mt-2 h-11 rounded-[10px] border px-3 text-sm outline-none focus:border-brand-pink ${submitted && !customer.email.includes("@") ? "border-red-300 bg-red-50" : "border-brand-line"}`} autoComplete="email" />
            </label>
            <label className="text-sm font-medium text-brand-ink">
              País
              <select value={countryCode} onChange={(event) => handleCountryChange(event.target.value)} disabled className="mt-2 h-11 w-full rounded-[10px] border border-brand-line px-3 text-sm outline-none focus:border-brand-pink disabled:bg-brand-soft">
                {countries.map((country) => (
                  <option key={country.code} value={country.code}>{country.name}</option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-brand-ink">
              Telefone
              <div className="mt-2 grid grid-cols-[110px_1fr] gap-2">
                <select value={dialCode} onChange={(event) => setDialCode(event.target.value)} className="h-11 rounded-[10px] border border-brand-line px-3 text-sm outline-none focus:border-brand-pink">
                  {countries.map((country) => (
                    <option key={country.code} value={country.dialCode}>{country.dialCode}</option>
                  ))}
                </select>
                <input type="tel" value={customer.phone} onChange={(event) => updateCustomer("phone", event.target.value)} className={`h-11 rounded-[10px] border px-3 text-sm outline-none focus:border-brand-pink ${submitted && !customer.phone.trim() ? "border-red-300 bg-red-50" : "border-brand-line"}`} autoComplete="tel-national" />
              </div>
            </label>
            <label className="text-sm font-medium text-brand-ink">
              Província
              <input value={customer.province} onChange={(event) => updateCustomer("province", event.target.value)} className={`mt-2 h-11 rounded-[10px] border px-3 text-sm outline-none focus:border-brand-pink ${submitted && !customer.province.trim() ? "border-red-300 bg-red-50" : "border-brand-line"}`} autoComplete="address-level1" />
            </label>
            <label className="text-sm font-medium text-brand-ink">
              Município
              <input value={customer.municipality} onChange={(event) => updateCustomer("municipality", event.target.value)} className={`mt-2 h-11 rounded-[10px] border px-3 text-sm outline-none focus:border-brand-pink ${submitted && !customer.municipality.trim() ? "border-red-300 bg-red-50" : "border-brand-line"}`} autoComplete="address-level2" />
            </label>
            <label className="text-sm font-medium text-brand-ink">
              Bairro
              <input value={customer.neighborhood} onChange={(event) => updateCustomer("neighborhood", event.target.value)} className={`mt-2 h-11 rounded-[10px] border px-3 text-sm outline-none focus:border-brand-pink ${submitted && !customer.neighborhood.trim() ? "border-red-300 bg-red-50" : "border-brand-line"}`} />
            </label>
            <label className="text-sm font-medium text-brand-ink">
              Rua / referência
              <input value={customer.streetReference} onChange={(event) => updateCustomer("streetReference", event.target.value)} className={`mt-2 h-11 rounded-[10px] border px-3 text-sm outline-none focus:border-brand-pink ${submitted && !customer.streetReference.trim() ? "border-red-300 bg-red-50" : "border-brand-line"}`} autoComplete="street-address" />
            </label>
          </div>
        </section>

        <section className="surface p-5">
          <h2 className="mb-5 text-lg font-bold text-brand-ink">Método de entrega</h2>
          {shippingLoading ? <p className="mb-4 text-sm text-brand-muted">A carregar metodos de entrega...</p> : null}
          {shippingError ? (
            <div className="mb-4 rounded-[10px] bg-red-50 p-3 text-sm font-medium text-red-700">
              {shippingError}
            </div>
          ) : null}
          {!shippingLoading && !shippingError && !availableShippingMethods.length ? (
            <div className="rounded-[10px] border border-brand-line p-4 text-sm text-brand-muted">
              Nenhum metodo de entrega disponivel para esta regiao.
            </div>
          ) : null}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {availableShippingMethods.map((method) => {
              const selected = shippingMethod === method.id;
              return (
                <button key={method.id} type="button" onClick={() => selectShippingMethod(method.id)} disabled={shippingApplying} className={`rounded-[10px] border p-4 text-left transition disabled:cursor-wait disabled:opacity-70 ${selected ? "border-brand-pink bg-[#fff5f6] shadow-soft" : "border-brand-line bg-white hover:border-brand-hover"}`}>
                  <div className="flex items-start justify-between gap-3">
                    <Truck className={selected ? "text-brand-pink" : "text-brand-muted"} size={24} />
                    <span className="text-sm font-bold text-brand-ink">{formatMoney(method.price)}</span>
                  </div>
                  <span className="mt-3 block text-sm font-bold text-brand-ink">{method.name}</span>
                  <span className="mt-2 block text-xs leading-5 text-brand-muted">{method.description}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="surface p-5">
          <h2 className="mb-5 text-lg font-bold text-brand-ink">Método de pagamento</h2>
          {paymentLoading ? <p className="mb-4 text-sm text-brand-muted">A preparar sessao de pagamento...</p> : null}
          {paymentError ? (
            <div className="mb-4 rounded-[10px] bg-red-50 p-3 text-sm font-medium text-red-700">
              {paymentError}
            </div>
          ) : null}
          {!paymentLoading && !paymentError && !availablePaymentMethods.length ? (
            <div className="rounded-[10px] border border-brand-line p-4 text-sm text-brand-muted">
              Nenhum provedor de pagamento disponivel para este carrinho.
            </div>
          ) : null}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {availablePaymentMethods.map((method) => {
              const selected = paymentMethod === method.id;
              return (
                <button key={method.id} type="button" onClick={() => selectPaymentMethod(method.id)} disabled={paymentLoading} className={`min-h-[132px] rounded-[10px] border p-4 text-left transition disabled:cursor-wait disabled:opacity-70 ${selected ? "border-brand-pink bg-[#fff5f6] shadow-soft" : "border-brand-line bg-white hover:border-brand-hover"}`}>
                  <CreditCard className={selected ? "text-brand-pink" : "text-brand-muted"} size={24} />
                  <span className="mt-3 block text-sm font-bold text-brand-ink">{method.name}</span>
                  <span className="mt-2 block text-xs leading-5 text-brand-muted">{method.description}</span>
                  {selected && paymentSession ? (
                    <span className="mt-3 block text-xs font-semibold uppercase text-brand-pink">
                      {paymentSession.status}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <aside className="surface h-fit p-5 xl:sticky xl:top-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-brand-ink">Resumo do pedido</h2>
          <button type="button" onClick={clearCart} className="text-xs font-semibold uppercase text-brand-muted hover:text-brand-hover">Limpar</button>
        </div>
        <div className="space-y-4">
          {lines.map((item) => (
            <article key={item.id} className="grid grid-cols-[72px_1fr] gap-3 rounded-[10px] border border-brand-line p-3">
              <div className="relative size-[72px] overflow-hidden rounded-md bg-brand-soft">
                <Image src={item.thumbnail?.url ?? "/assets/images/products/1.jpg"} alt={item.thumbnail?.alt ?? item.title} fill sizes="72px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <Link href={`/produtos/${item.handle}`} className="line-clamp-2 text-sm font-semibold text-brand-ink">{item.title}</Link>
                <p className="mt-1 text-xs text-brand-muted">{formatMoney(item.unitPrice)}</p>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="flex h-9 items-center rounded-[10px] border border-brand-line">
                    <button type="button" onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)} className="grid size-9 place-items-center text-brand-muted hover:text-brand-hover"><Minus size={15} /></button>
                    <input type="number" min={1} value={item.quantity} onChange={(event) => updateQuantity(item.productId, Number(event.target.value), item.variantId)} className="h-9 w-11 border-x border-brand-line text-center text-sm font-semibold outline-none" />
                    <button type="button" onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)} className="grid size-9 place-items-center text-brand-muted hover:text-brand-hover"><Plus size={15} /></button>
                  </div>
                  <button type="button" onClick={() => removeFromCart(item.productId, item.variantId)} className="grid size-9 place-items-center rounded-[10px] border border-brand-line text-brand-muted hover:text-brand-hover"><Trash2 size={16} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 space-y-3 border-t border-brand-line pt-5 text-sm">
          <div className="flex justify-between text-brand-muted"><span>Subtotal</span><span>{formatMoney(storeCart.subtotal)}</span></div>
          <div className="flex justify-between text-brand-muted"><span>{selectedShipping?.name ?? "Entrega"}</span><span>{formatMoney(storeCart.shippingTotal)}</span></div>
          <div className="flex justify-between border-t border-brand-line pt-3 text-lg font-bold text-brand-ink"><span>Total a pagar</span><span>{formatMoney(storeCart.total)}</span></div>
        </div>

        <div className="mt-5">
          <TurnstileWidget action="checkout_confirm" onToken={setTurnstileToken} />
          {turnstileStatus ? <p className="mt-2 text-xs text-brand-muted">{turnstileStatus}</p> : null}
          {checkoutState.message ? (
            <div className={`mt-2 rounded-[10px] p-3 text-sm ${checkoutState.paymentStatus === "failed" ? "bg-red-50 text-red-700" : "bg-[#f0fbf5] text-[#26764f]"}`}>
              <p className="font-semibold">{checkoutState.message}</p>
            </div>
          ) : null}
          <label className="mt-4 flex items-start gap-2 text-xs leading-5 text-brand-muted">
            <input type="checkbox" checked={termsAccepted} onChange={(event) => setTermsAccepted(event.target.checked)} className="mt-0.5 size-4 accent-brand-pink" />
            Aceito os Termos & Condições, Política de Privacidade e tratamento dos dados necessários para processar o pedido.
          </label>
        </div>

        <button type="button" onClick={confirmOrder} disabled={confirming} className="btn-primary mt-5 w-full">
          {confirming ? "A processar..." : "Confirmar pedido"}
        </button>
        <div className="mt-4 flex items-center gap-2 text-xs text-brand-muted">
          <ShieldCheck size={15} className="text-brand-pink" />
          O frontend apenas acompanha estados. Pagamentos reais serão confirmados por backend, webhooks e callbacks.
        </div>
      </aside>
    </div>
  );
}
