import { ProductCard } from "@/components/product/ProductCard";
import { ProductMiniCard } from "@/components/product/ProductMiniCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FeaturedDealActions } from "@/components/home/FeaturedDealActions";
import type { StoreProduct } from "@/types/storefront";
import { EmptyCatalogState } from "@/components/catalog/EmptyCatalogState";

export function ProductShowcase({ products }: { products: StoreProduct[] }) {
  const groups = [
    { title: "Novidades", items: products.slice(0, 4) },
    { title: "Tendências", items: [products[3], products[5], products[1], products[6]].filter((item): item is StoreProduct => Boolean(item)) },
    { title: "Melhor avaliados", items: [products[0], products[7], products[2], products[4]].filter((item): item is StoreProduct => Boolean(item)) }
  ];
  const featuredProduct = products[0];

  if (!products.length) {
    return (
      <div className="min-w-0 flex-1">
        <EmptyCatalogState
          title="Catalogo em preparacao"
          description="A loja ja esta ligada ao backend Medusa Angola/AOA. Os produtos reais aparecerao aqui assim que forem cadastrados."
          actionHref="/loja"
          actionLabel="Ver catalogo"
        />
      </div>
    );
  }

  return (
    <div className="min-w-0 flex-1 space-y-9">
      <div className="grid gap-7 xl:grid-cols-3">
        {groups.map((group) => (
          <section key={group.title} className="surface min-w-0 p-5">
            <SectionTitle>{group.title}</SectionTitle>
            <div className="has-scrollbar flex gap-4 overflow-x-auto xl:block xl:space-y-4 xl:overflow-visible">
              {group.items.length ? group.items.map((product) => (
                <ProductMiniCard key={product.id} product={product} />
              )) : <p className="text-sm text-brand-muted">Sem produtos nesta selecao.</p>}
            </div>
          </section>
        ))}
      </div>

      {featuredProduct ? (
        <section>
          <SectionTitle>Produto em destaque</SectionTitle>
          <div className="surface-tint p-5 sm:p-7">
            <div className="grid gap-8 md:grid-cols-[minmax(220px,420px)_1fr]">
              <ProductCard product={featuredProduct} />
              <div className="flex flex-col justify-center">
                <h3 className="text-xl font-bold text-brand-ink">Tratamento corporal e facial completo</h3>
                <p className="mt-3 text-sm leading-6 text-brand-muted">
                  Um destaque premium preparado para promoções vindas do MedusaJS: preço, stock, rating, variantes e estado de campanha ficam isolados em dados.
                </p>
                <div className="mt-5 grid grid-cols-4 gap-3 text-center">
                  {["360", "24", "59", "12"].map((value, index) => (
                    <div key={index} className="rounded-[10px] bg-brand-soft p-3">
                      <p className="font-bold text-brand-ink">{value}</p>
                      <p className="text-[11px] uppercase text-brand-muted">{["Dias", "Horas", "Min", "Seg"][index]}</p>
                    </div>
                  ))}
                </div>
                <FeaturedDealActions productId={featuredProduct.id} products={products} />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section>
        <div className="mb-7 flex items-end justify-between gap-4 border-b border-brand-line pb-3">
          <div>
            <p className="text-xs font-bold uppercase text-brand-pink">Curadoria</p>
            <h2 className="text-xl font-bold text-brand-ink">Novos produtos</h2>
          </div>
          <span className="hidden text-sm text-brand-muted sm:block">Selecionados para uma rotina premium</span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
