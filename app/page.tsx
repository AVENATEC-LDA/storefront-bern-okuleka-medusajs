import { CategoryScroller } from "@/components/home/CategoryScroller";
import { HeroBanner } from "@/components/home/HeroBanner";
import { InfoPanels } from "@/components/home/InfoPanels";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { Sidebar } from "@/components/home/Sidebar";
import { getCategories, getProducts } from "@/lib/storefront/catalog";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <main className="mobile-bottom-safe">
      <HeroBanner />
      <CategoryScroller categories={categories} />
      <section className="bg-gradient-to-b from-white to-brand-cream/60 pb-12">
        <div className="container-shell flex gap-8">
          <Sidebar products={products} categories={categories} />
          <ProductShowcase products={products} />
        </div>
      </section>
      <InfoPanels />
    </main>
  );
}
