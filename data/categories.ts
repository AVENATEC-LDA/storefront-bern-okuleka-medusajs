import type { Category } from "@/types/store";
import { adaptMockCategories } from "@/lib/adapters/category-adapter";

export const mockCategories: Category[] = [
  {
    id: "skin-care",
    name: "Cuidados de pele",
    slug: "cuidados-de-pele",
    count: 53,
    icon: "/assets/images/icons/cosmetics.svg",
    image: "/assets/images/products/3.jpg",
    children: [
      { name: "Séruns", count: 18 },
      { name: "Hidratantes", count: 14 },
      { name: "Protetor solar", count: 21 }
    ]
  },
  {
    id: "hair-care",
    name: "Cabelo",
    slug: "cabelo",
    count: 58,
    icon: "/assets/images/icons/hat.svg",
    image: "/assets/images/products/shampoo.jpg",
    children: [
      { name: "Shampoo", count: 22 },
      { name: "Máscaras", count: 19 },
      { name: "Tratamentos", count: 17 }
    ]
  },
  {
    id: "fragrance",
    name: "Perfumes",
    slug: "perfumes",
    count: 68,
    icon: "/assets/images/icons/perfume.svg",
    image: "/assets/images/products/perfume.jpg",
    children: [
      { name: "Feminino", count: 31 },
      { name: "Masculino", count: 20 },
      { name: "Body splash", count: 17 }
    ]
  },
  {
    id: "makeup",
    name: "Maquilhagem",
    slug: "maquilhagem",
    count: 84,
    icon: "/assets/images/icons/jewelry.svg",
    image: "/assets/images/products/jewellery-1.jpg",
    children: [
      { name: "Lábios", count: 32 },
      { name: "Rosto", count: 28 },
      { name: "Olhos", count: 24 }
    ]
  },
  {
    id: "body-care",
    name: "Corpo & banho",
    slug: "corpo-banho",
    count: 35,
    icon: "/assets/images/icons/bag.svg",
    image: "/assets/images/products/1.jpg",
    children: [
      { name: "Óleos", count: 11 },
      { name: "Loções", count: 13 },
      { name: "Sabonetes", count: 11 }
    ]
  },
  {
    id: "wellness",
    name: "Bem-estar",
    slug: "bem-estar",
    count: 16,
    icon: "/assets/images/icons/watch.svg",
    image: "/assets/images/products/watch-1.jpg",
    children: [
      { name: "Spa em casa", count: 7 },
      { name: "Aromas", count: 5 },
      { name: "Kits", count: 4 }
    ]
  }
];

export const categories = adaptMockCategories(mockCategories);
