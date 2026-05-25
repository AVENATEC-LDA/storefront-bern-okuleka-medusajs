"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { adaptMockCart } from "@/lib/adapters/cart-adapter";
import { canUseMockFallback, storefrontConfig } from "@/lib/config/storefront";
import {
  addToCart as addMedusaCartItem,
  createCart,
  getCart,
  removeCartItem,
  updateCartItem
} from "@/lib/medusa/cart";
import { useRegion } from "@/components/providers/RegionProvider";
import type { StoreCart, StoreProduct } from "@/types/storefront";

type CartLine = {
  productId: string;
  variantId?: string;
  lineItemId?: string;
  quantity: number;
  product?: StoreProduct;
};

type StoreContextValue = {
  cartId: string;
  cart: CartLine[];
  storeCart: StoreCart | null;
  wishlist: string[];
  cartCount: number;
  wishlistCount: number;
  cartLoading: boolean;
  cartError: string | null;
  retryCart: () => void;
  syncCart: (cart: StoreCart) => void;
  addToCart: (productId: string, quantity?: number, variantId?: string, product?: StoreProduct) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const storageKey = "bern-okuleka-store";
const cartCookieName = "bern_cart_id";

function createLocalCartId() {
  return `cart_beta_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function isSameCartLine(item: CartLine, productId: string, variantId?: string) {
  return item.productId === productId && (item.variantId === variantId || !item.variantId || !variantId);
}

function readStorage() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function writeStorage(cartId: string, cart: CartLine[], wishlist: string[]) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.setItem(storageKey, JSON.stringify({ cartId, cart, wishlist }));
  } catch {
    // Storage can be blocked in private mode or restrictive browsers.
  }
}

function persistCartCookie(cartId: string) {
  try {
    document.cookie = `${cartCookieName}=${encodeURIComponent(cartId)}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    // Cookie writes can be blocked by strict browser settings.
  }
}

function clearStorage() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.removeItem(storageKey);
  } catch {
    // Ignore storage cleanup failures.
  }
}

function cartLinesFromStoreCart(cart: StoreCart): CartLine[] {
  return cart.items.map((item) => ({
    productId: item.productId,
    variantId: item.variantId,
    lineItemId: item.id,
    quantity: item.quantity
  }));
}

function mergeSnapshots(lines: CartLine[], snapshots: CartLine[]) {
  return lines.map((line) => {
    const snapshot = snapshots.find((item) => item.productId === line.productId && item.variantId === line.variantId);
    return snapshot?.product ? { ...line, product: snapshot.product } : line;
  });
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { regionId } = useRegion();
  const [cart, setCart] = useState<CartLine[]>([]);
  const [storeCart, setStoreCart] = useState<StoreCart | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartId, setCartId] = useState("cart_beta_local");
  const [cartLoading, setCartLoading] = useState(false);
  const [cartError, setCartError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  const mockFallbackEnabled = canUseMockFallback();
  const useMedusaCart = storefrontConfig.useMedusa;

  useEffect(() => {
    const raw = readStorage();
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw) as { cartId?: string; cart?: CartLine[]; wishlist?: string[] };
      setCartId(parsed.cartId ?? createLocalCartId());
      setCart(parsed.cart ?? []);
      setWishlist(parsed.wishlist ?? []);
    } catch {
      clearStorage();
    }
  }, []);

  useEffect(() => {
    writeStorage(cartId, cart, wishlist);
    if (useMedusaCart && cartId && !cartId.startsWith("cart_beta_")) persistCartCookie(cartId);
  }, [cartId, cart, wishlist, useMedusaCart]);

  useEffect(() => {
    if (!useMedusaCart || !regionId) {
      if (!useMedusaCart && mockFallbackEnabled) {
        setStoreCart(adaptMockCart({ id: cartId, lines: cart, products: cart.map((line) => line.product).filter((product): product is StoreProduct => Boolean(product)) }));
      }
      return;
    }

    let cancelled = false;

    async function bootCart() {
      setCartLoading(true);
      setCartError(null);

      try {
        const nextCart = cartId && !cartId.startsWith("cart_beta_") ? await getCart(cartId) : await createCart(regionId!);
        if (cancelled) return;
        setCartId(nextCart.id);
        setStoreCart(nextCart);
        setCart((current) => mergeSnapshots(cartLinesFromStoreCart(nextCart), current));
      } catch {
        if (cancelled) return;
        if (mockFallbackEnabled) {
          setStoreCart(adaptMockCart({ id: cartId, lines: cart, products: cart.map((line) => line.product).filter((product): product is StoreProduct => Boolean(product)) }));
          setCartError(null);
        } else {
          setStoreCart(null);
          setCart([]);
          setCartError("Nao foi possivel carregar o carrinho real. Tente novamente.");
        }
      } finally {
        if (!cancelled) setCartLoading(false);
      }
    }

    bootCart();

    return () => {
      cancelled = true;
    };
  }, [cartId, mockFallbackEnabled, regionId, retryToken, useMedusaCart]);

  const syncStoreCart = useCallback((nextCart: StoreCart) => {
    setCartId(nextCart.id);
    setStoreCart(nextCart);
    setCart((current) => mergeSnapshots(cartLinesFromStoreCart(nextCart), current));
    setCartError(null);
  }, []);

  const ensureCart = useCallback(async () => {
    if (storeCart) return storeCart;
    if (!regionId) throw new Error("Regiao Angola/AOA indisponivel para criar carrinho.");
    const nextCart = await createCart(regionId);
    syncStoreCart(nextCart);
    return nextCart;
  }, [regionId, storeCart, syncStoreCart]);

  const localAddToCart = useCallback((productId: string, quantity = 1, variantId?: string, product?: StoreProduct) => {
    setCart((items) => {
      const existing = items.find((item) => isSameCartLine(item, productId, variantId));
      if (!existing) return [...items, { productId, variantId, quantity, product }];
      return items.map((item) =>
        isSameCartLine(item, productId, variantId)
          ? { ...item, variantId: item.variantId ?? variantId, product: item.product ?? product, quantity: item.quantity + quantity }
          : item
      );
    });
  }, []);

  const value = useMemo<StoreContextValue>(() => {
    return {
      cartId,
      cart,
      storeCart,
      wishlist,
      cartLoading,
      cartError,
      retryCart: () => setRetryToken((token) => token + 1),
      syncCart: syncStoreCart,
      cartCount: storeCart?.items.reduce((total, item) => total + item.quantity, 0) ?? cart.reduce((total, item) => total + item.quantity, 0),
      wishlistCount: wishlist.length,
      addToCart: (productId, quantity = 1, variantId, product) => {
        if (!useMedusaCart) {
          localAddToCart(productId, quantity, variantId, product);
          return;
        }

        if (!variantId) {
          setCartError("Este produto nao tem uma variante valida para adicionar ao carrinho.");
          return;
        }

        localAddToCart(productId, quantity, variantId, product);
        setCartLoading(true);
        ensureCart()
          .then((activeCart) => addMedusaCartItem(activeCart.id, variantId, quantity))
          .then(syncStoreCart)
          .catch(() => {
            if (!mockFallbackEnabled) {
              setCart((items) => items.filter((item) => !isSameCartLine(item, productId, variantId)));
              setCartError("Nao foi possivel adicionar ao carrinho real. Tente novamente.");
            }
          })
          .finally(() => {
            setCartLoading(false);
          });
      },
      removeFromCart: (productId, variantId) => {
        const line = storeCart?.items.find((item) => isSameCartLine({ productId: item.productId, variantId: item.variantId, quantity: item.quantity }, productId, variantId));

        setCart((items) => items.filter((item) => !isSameCartLine(item, productId, variantId)));

        if (!useMedusaCart || !storeCart || !line) return;
        removeCartItem(storeCart.id, line.id)
          .then(syncStoreCart)
          .catch(() => {
            if (!mockFallbackEnabled) setCartError("Nao foi possivel remover o item do carrinho real. Tente novamente.");
          });
      },
      updateQuantity: (productId, quantity, variantId) => {
        const line = storeCart?.items.find((item) => isSameCartLine({ productId: item.productId, variantId: item.variantId, quantity: item.quantity }, productId, variantId));

        if (quantity <= 0) {
          setCart((items) => items.filter((item) => !isSameCartLine(item, productId, variantId)));
        } else {
          setCart((items) =>
            items.map((item) => (isSameCartLine(item, productId, variantId) ? { ...item, variantId: item.variantId ?? variantId, quantity } : item))
          );
        }

        if (!useMedusaCart || !storeCart || !line) return;
        const request = quantity <= 0 ? removeCartItem(storeCart.id, line.id) : updateCartItem(storeCart.id, line.id, quantity);
        request
          .then(syncStoreCart)
          .catch(() => {
            if (!mockFallbackEnabled) setCartError("Nao foi possivel atualizar o carrinho real. Tente novamente.");
          });
      },
      clearCart: () => {
        setCart([]);
        if (!useMedusaCart || !storeCart) {
          setStoreCart(null);
          return;
        }

        storeCart.items
          .reduce<Promise<StoreCart | null>>(
            (promise, item) => promise.then(() => removeCartItem(storeCart.id, item.id)),
            Promise.resolve(storeCart)
          )
          .then((nextCart) => {
            if (nextCart) syncStoreCart(nextCart);
          })
          .catch(() => {
            if (!mockFallbackEnabled) setCartError("Nao foi possivel limpar o carrinho real. Tente novamente.");
          });
      },
      toggleWishlist: (productId) => {
        setWishlist((items) =>
          items.includes(productId) ? items.filter((item) => item !== productId) : [...items, productId]
        );
      },
      isWishlisted: (productId) => wishlist.includes(productId)
    };
  }, [
    cart,
    cartError,
    cartId,
    cartLoading,
    ensureCart,
    localAddToCart,
    mockFallbackEnabled,
    storeCart,
    syncStoreCart,
    useMedusaCart,
    wishlist
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
}
