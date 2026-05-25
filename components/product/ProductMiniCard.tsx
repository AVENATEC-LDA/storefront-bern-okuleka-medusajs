import Image from "next/image";
import Link from "next/link";
import type { StoreProduct } from "@/types/storefront";
import { formatMoney } from "@/lib/format";

export function ProductMiniCard({ product }: { product: StoreProduct }) {
  return (
    <article className="flex min-w-[260px] items-center gap-4 rounded-[10px] border border-brand-line bg-white p-3">
      <Link href={`/produtos/${product.handle}`} className="relative size-16 shrink-0 overflow-hidden rounded-md bg-brand-soft">
        <Image src={product.thumbnail.url} alt={product.thumbnail.alt ?? product.title} fill sizes="64px" className="object-cover" loading="lazy" />
      </Link>
      <div className="min-w-0">
        <Link href={`/produtos/${product.handle}`} className="line-clamp-1 text-sm font-medium text-brand-ink">
          {product.title}
        </Link>
        <p className="mt-1 text-xs text-brand-muted">{product.categoryName}</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm font-semibold text-brand-pink">{formatMoney(product.price)}</span>
          {product.compareAtPrice ? <del className="text-xs text-brand-muted">{formatMoney(product.compareAtPrice)}</del> : null}
        </div>
      </div>
    </article>
  );
}
