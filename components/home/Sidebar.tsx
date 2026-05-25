"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { formatPrice } from "@/lib/format";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { StoreCategory, StoreProduct } from "@/types/storefront";

export function Sidebar({ products: providedProducts, categories }: { products?: StoreProduct[]; categories: StoreCategory[] }) {
  const products = providedProducts ?? [];
  const [openCategory, setOpenCategory] = useState(categories[0]?.id ?? "");
  const bestSeller = products[0];

  return (
    <aside className="hidden lg:block lg:w-[280px] lg:shrink-0">
      <div className="sticky top-5 space-y-8">
        <div className="rounded-[10px] border border-brand-line p-5">
          <h2 className="mb-4 text-base font-semibold text-brand-ink">Categoria</h2>
          <ul>
            {categories.map((category) => {
              const open = openCategory === category.id;
              return (
                <li key={category.id} className="border-b border-brand-line last:border-b-0">
                  <button type="button" onClick={() => setOpenCategory(open ? "" : category.id)} className="flex w-full items-center justify-between py-3 text-sm font-medium text-brand-muted">
                    <span className="flex items-center gap-3">
                      <Image src={category.icon?.url ?? "/assets/images/icons/cosmetics.svg"} alt="" width={20} height={20} />
                      {category.name}
                    </span>
                    <ChevronDown size={16} className={`transition ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open ? (
                    <ul className="space-y-2 pb-3 pl-8">
                      {category.children?.map((child) => (
                        <li key={child.name} className="flex justify-between text-sm text-brand-muted">
                          <span>{child.name}</span>
                          <span>{child.productCount ?? 0}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>

        {bestSeller ? (
        <div>
          <SectionTitle>Mais vendido</SectionTitle>
          <article className="flex gap-4">
            <div className="relative size-20 overflow-hidden rounded-md bg-brand-soft">
              <Image src={bestSeller.thumbnail.url} alt={bestSeller.thumbnail.alt ?? bestSeller.title} fill sizes="80px" className="object-cover" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-brand-ink">{bestSeller.title}</h3>
              <p className="mt-1 text-xs text-brand-muted">{bestSeller.categoryName}</p>
              <p className="mt-2 font-bold text-brand-pink">{formatPrice(bestSeller.price.amount)}</p>
            </div>
          </article>
        </div>
        ) : null}
      </div>
    </aside>
  );
}
