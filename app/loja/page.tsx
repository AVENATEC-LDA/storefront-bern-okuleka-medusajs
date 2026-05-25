import type { Metadata } from "next";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";

export const metadata: Metadata = {
  title: "Loja | BERN OKULEKA"
};

type ShopPageProps = {
  searchParams: Promise<{ q?: string; category?: string; maxPrice?: string; sort?: string }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;

  return (
    <CatalogGrid
      title="Loja"
      description="Explore produtos de beleza, cosméticos, skincare, cabelo, perfumes e cuidados pessoais."
      query={params.q}
      category={params.category}
      maxPrice={params.maxPrice ? Number(params.maxPrice) : undefined}
      sort={params.sort}
    />
  );
}
