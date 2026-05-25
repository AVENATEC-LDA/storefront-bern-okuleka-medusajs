"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { StoreCategory } from "@/types/storefront";

export function CategoryScroller({ categories }: { categories: StoreCategory[] }) {
  const [paused, setPaused] = useState(false);
  const loopedCategories = [...categories, ...categories];

  return (
    <section className="bg-white pb-10 pt-2">
      <div className="container-shell overflow-hidden">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase text-brand-pink">Categorias</p>
            <h2 className="mt-1 text-xl font-bold text-brand-ink">Compre por ritual de beleza</h2>
          </div>
          <Link href="/loja" className="hidden text-sm font-bold uppercase text-brand-pink transition hover:text-brand-hover sm:block">
            Ver loja
          </Link>
        </div>
        <div
          className={`category-marquee relative ${paused ? "is-paused" : ""}`}
          onPointerDown={() => setPaused(true)}
          onPointerUp={() => setPaused(false)}
          onPointerCancel={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent" />
          <div className="category-marquee-track flex w-max gap-4 pb-2">
            {loopedCategories.map((category, index) => (
              <article key={`${category.id}-${index}`} className="interactive-card flex w-[280px] shrink-0 items-center gap-3 p-3">
                <Link href={`/categorias/${category.handle}`} className="relative size-16 shrink-0 overflow-hidden rounded-[10px] bg-brand-soft">
                  <Image
                    src={(category.image ?? category.icon)?.url ?? "/assets/images/products/1.jpg"}
                    alt={category.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                    loading="lazy"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center justify-between gap-3">
                    <h3 className="line-clamp-1 text-sm font-semibold uppercase text-brand-ink">{category.name}</h3>
                    <span className="text-xs text-brand-muted">({category.productCount ?? 0})</span>
                  </div>
                  <Link href={`/categorias/${category.handle}`} className="text-sm font-medium text-brand-pink transition hover:text-brand-hover">
                    Ver tudo
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
