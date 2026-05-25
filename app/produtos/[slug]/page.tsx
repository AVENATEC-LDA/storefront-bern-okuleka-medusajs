import Link from "next/link";
import type { Metadata } from "next";
import { ProductCard } from "@/components/product/ProductCard";
import { getProducts } from "@/lib/storefront/catalog";
import { formatPrice } from "@/lib/format";
import { getProductBySlugAsync } from "@/lib/catalog";
import { Rating } from "@/components/product/Rating";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchasePanel } from "@/components/product/ProductPurchasePanel";
import { ProductDetails } from "@/components/product/ProductDetails";
import { EmptyCatalogState } from "@/components/catalog/EmptyCatalogState";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlugAsync(slug);

  return {
    title: product ? `${product.title} | BERN OKULEKA` : "Produto | BERN OKULEKA",
    description: product?.description
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlugAsync(slug);
  if (!product) {
    return (
      <main className="mobile-bottom-safe">
        <section className="border-b border-brand-line bg-brand-soft py-10">
          <div className="container-shell">
            <p className="mb-2 text-sm font-semibold uppercase text-brand-pink">BERN OKULEKA</p>
            <h1 className="text-3xl font-bold text-brand-ink">Produto nao encontrado</h1>
          </div>
        </section>
        <section className="container-shell py-10">
          <EmptyCatalogState
            title="Produto nao encontrado"
            description="Este produto nao existe no catalogo Medusa atual ou ainda nao foi publicado para o canal online."
            actionHref="/loja"
            actionLabel="Voltar para loja"
          />
        </section>
      </main>
    );
  }

  const products = await getProducts();
  const related = products.filter((item) => item.categoryName === product.categoryName && item.id !== product.id).slice(0, 4);
  const gallery = product.images.length ? product.images : [product.thumbnail];
  const stock = product.variants[0]?.inventoryQuantity ?? 0;
  const stockPercent = Math.min((stock / 70) * 100, 100);

  return (
    <main className="mobile-bottom-safe">
      <section className="border-b border-brand-line bg-brand-soft py-4">
        <div className="container-shell flex flex-wrap items-center gap-2 text-sm text-brand-muted">
          <Link href="/" className="hover:text-brand-hover">Início</Link>
          <span>/</span>
          <Link href="/loja" className="hover:text-brand-hover">Loja</Link>
          <span>/</span>
          <span className="text-brand-ink">{product.title}</span>
        </div>
      </section>

      <section className="container-shell grid gap-10 py-10 lg:grid-cols-[minmax(420px,1fr)_minmax(420px,0.95fr)]">
        <ProductGallery images={gallery} name={product.title} />

        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Link href={`/loja?category=${encodeURIComponent(product.categoryName)}`} className="rounded bg-[#fff5f6] px-3 py-1 text-xs font-semibold uppercase text-brand-pink">
              {product.categoryName}
            </Link>
            {product.badge ? <span className="rounded bg-brand-ink px-3 py-1 text-xs font-semibold uppercase text-white">{product.badge}</span> : null}
          </div>

          <h1 className="text-3xl font-bold leading-tight text-brand-ink lg:text-4xl">{product.title}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <p className="text-sm text-brand-muted">Marca: <b className="text-brand-ink">{product.brand}</b></p>
            <span className="hidden h-4 w-px bg-brand-line sm:block" />
            <p className="text-sm text-brand-muted">SKU: <b className="text-brand-ink">{product.id.toUpperCase()}</b></p>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <Rating value={product.rating} />
            <span className="text-sm text-brand-muted">({product.rating ?? 0}.0) 12 avaliações</span>
          </div>

          <div className="mt-5 flex flex-wrap items-end gap-3">
            <span className="text-2xl font-bold text-brand-ink">{formatPrice(product.price.amount)}</span>
            {product.compareAtPrice ? <del className="text-brand-muted">{formatPrice(product.compareAtPrice.amount)}</del> : null}
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-brand-soft">
            <div className="h-full rounded-full bg-brand-pink" style={{ width: `${stockPercent}%` }} />
          </div>
          <p className="mt-2 text-sm text-brand-muted">Stock disponível: <b className="text-brand-ink">{stock}</b></p>

          <p className="mt-5 max-w-xl text-sm leading-7 text-brand-muted">
            {product.description ?? "Produto selecionado para a curadoria premium da BERN OKULEKA, preparado para variantes, stock e preços dinâmicos via MedusaJS."}
          </p>

          <ProductPurchasePanel product={product} />
        </div>
      </section>

      <ProductDetails product={product} />

      {related.length ? (
        <section className="container-shell pb-12">
          <h2 className="section-title">Produtos relacionados</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
