"use client";

import Link from "next/link";
import { products } from "@/lib/storefront/catalog";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductCard } from "@/components/product/ProductCard";

export function WishlistView() {
  const { wishlist } = useStore();
  const items = products.filter((product) => wishlist.includes(product.id));

  if (!items.length) {
    return (
      <div className="rounded-[10px] border border-brand-line p-8 text-center">
        <h2 className="text-xl font-bold text-brand-ink">Wishlist vazia</h2>
        <p className="mt-2 text-sm text-brand-muted">Guarde produtos para acompanhar mais tarde.</p>
        <Link href="/loja" className="mt-5 inline-block rounded-[10px] bg-brand-pink px-6 py-3 text-sm font-bold uppercase text-white">
          Explorar produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
