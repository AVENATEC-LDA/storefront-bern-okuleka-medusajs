import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";
import { getCategoryBySlugAsync } from "@/lib/catalog";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlugAsync(slug);
  return {
    title: category ? `${category.name} | BERN OKULEKA` : "Categoria | BERN OKULEKA"
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlugAsync(slug);
  if (!category) notFound();

  return (
    <CatalogGrid
      title={category.name}
      description={`Produtos selecionados em ${category.name.toLowerCase()} para a BERN OKULEKA.`}
      category={category.name}
    />
  );
}
