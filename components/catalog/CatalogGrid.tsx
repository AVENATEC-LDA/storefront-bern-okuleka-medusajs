import { getCategories } from "@/lib/storefront/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { filterProductsAsync } from "@/lib/catalog";
import { EmptyCatalogState } from "@/components/catalog/EmptyCatalogState";

type CatalogGridProps = {
  title: string;
  description?: string;
  query?: string;
  category?: string;
  maxPrice?: number;
  sort?: string;
};

export async function CatalogGrid({ title, description, query, category, maxPrice, sort }: CatalogGridProps) {
  const products = await filterProductsAsync({ query, category, maxPrice, sort });
  const categories = await getCategories();

  return (
    <main className="mobile-bottom-safe">
      <section className="border-b border-brand-line bg-brand-soft py-10">
        <div className="container-shell">
          <p className="mb-2 text-sm font-semibold uppercase text-brand-pink">BERN OKULEKA</p>
          <h1 className="text-3xl font-bold text-brand-ink">{title}</h1>
          {description ? <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-muted">{description}</p> : null}
        </div>
      </section>

      <section className="container-shell grid gap-8 py-10 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-[10px] border border-brand-line p-5 lg:sticky lg:top-5 lg:h-fit">
          <h2 className="mb-4 text-base font-semibold text-brand-ink">Filtros</h2>
          <form action="/loja" className="space-y-5">
            <div>
              <label htmlFor="q" className="mb-2 block text-sm font-medium text-brand-ink">Busca</label>
              <input id="q" name="q" defaultValue={query} className="h-11 rounded-[10px] border border-brand-line px-3 text-sm outline-none focus:border-brand-pink" placeholder="Produto, marca..." />
            </div>
            <div>
              <label htmlFor="category" className="mb-2 block text-sm font-medium text-brand-ink">Categoria</label>
              <select id="category" name="category" defaultValue={category ?? ""} className="h-11 w-full rounded-[10px] border border-brand-line px-3 text-sm outline-none focus:border-brand-pink">
                <option value="">Todas</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.name}>{item.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="maxPrice" className="mb-2 block text-sm font-medium text-brand-ink">Preço máximo</label>
              <input id="maxPrice" name="maxPrice" type="number" defaultValue={maxPrice} className="h-11 rounded-[10px] border border-brand-line px-3 text-sm outline-none focus:border-brand-pink" placeholder="30000" />
            </div>
            <div>
              <label htmlFor="sort" className="mb-2 block text-sm font-medium text-brand-ink">Ordenar</label>
              <select id="sort" name="sort" defaultValue={sort ?? "name"} className="h-11 w-full rounded-[10px] border border-brand-line px-3 text-sm outline-none focus:border-brand-pink">
                <option value="name">Nome</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
                <option value="rating">Melhor avaliação</option>
              </select>
            </div>
            <button type="submit" className="w-full rounded-[10px] bg-brand-ink px-5 py-3 text-sm font-bold uppercase text-white transition hover:bg-brand-hover">
              Aplicar filtros
            </button>
          </form>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-brand-muted">{products.length} produto(s) encontrado(s)</p>
          </div>
          {products.length ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyCatalogState
              title={category ? "Categoria sem produtos" : "Catalogo sem produtos"}
              description={
                query || category || maxPrice
                  ? "Nao encontramos produtos para estes filtros. Assim que os produtos reais forem cadastrados no Medusa, eles aparecerao aqui."
                  : "O backend Medusa esta pronto, mas ainda nao existem produtos reais cadastrados para a loja."
              }
              actionHref={query || category || maxPrice ? "/loja" : undefined}
              actionLabel={query || category || maxPrice ? "Limpar filtros" : undefined}
            />
          )}
        </div>
      </section>
    </main>
  );
}
