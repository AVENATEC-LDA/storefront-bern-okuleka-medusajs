"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { StoreProduct } from "@/types/storefront";
import { QuickViewModal } from "@/components/product/QuickViewModal";

type QuickViewContextValue = {
  openQuickView: (product: StoreProduct) => void;
};

const QuickViewContext = createContext<QuickViewContextValue | null>(null);

export function QuickViewProvider({ children }: { children: React.ReactNode }) {
  const [product, setProduct] = useState<StoreProduct | null>(null);

  const openQuickView = useCallback((nextProduct: StoreProduct) => {
    setProduct(nextProduct);
  }, []);

  const value = useMemo(() => ({ openQuickView }), [openQuickView]);

  return (
    <QuickViewContext.Provider value={value}>
      {children}
      {product ? <QuickViewModal product={product} open onClose={() => setProduct(null)} /> : null}
    </QuickViewContext.Provider>
  );
}

export function useQuickView() {
  const context = useContext(QuickViewContext);
  if (!context) throw new Error("useQuickView must be used within QuickViewProvider");
  return context;
}
