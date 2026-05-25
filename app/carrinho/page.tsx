import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { ProductCard } from "@/components/product/ProductCard";
import { getProducts } from "@/lib/storefront/catalog";

export const metadata: Metadata = {
  title: "Carrinho | BERN OKULEKA"
};

export const dynamic = "force-dynamic";

export default async function CartPage() {
  const products = await getProducts();

  return (
    <main className="mobile-bottom-safe">
      <section className="border-b border-brand-line bg-brand-soft py-10">
        <div className="container-shell">
          <p className="mb-2 text-sm font-semibold uppercase text-brand-pink">BERN OKULEKA</p>
          <h1 className="text-3xl font-bold text-brand-ink">Carrinho</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-muted">
            Revise produtos, ajuste quantidades e avance para o checkout quando o carrinho estiver pronto.
          </p>
        </div>
      </section>

      <section className="container-shell py-10">
        <CartView />
      </section>

      {products.length ? (
        <section className="container-shell pb-12">
          <h2 className="section-title">Tambem pode gostar</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
