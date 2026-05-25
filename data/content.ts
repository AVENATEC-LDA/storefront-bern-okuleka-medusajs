import type { Banner, BlogPost } from "@/types/store";

export const banners: Banner[] = [
  {
    id: "glow",
    eyebrow: "Coleção em destaque",
    title: "Ritual de beleza premium",
    text: "a partir de 8.700 Kz",
    cta: "Comprar agora",
    href: "/loja",
    image: "/assets/images/banner-1.jpg"
  },
  {
    id: "fragrance",
    eyebrow: "Perfumes & cuidados",
    title: "Fragrâncias para todos os dias",
    text: "até 25% de desconto",
    cta: "Ver ofertas",
    href: "/loja?category=perfumes",
    image: "/assets/images/banner-2.jpg"
  },
  {
    id: "summer",
    eyebrow: "Oferta especial",
    title: "Pele luminosa no verão",
    text: "kits selecionados",
    cta: "Explorar",
    href: "/promocoes",
    image: "/assets/images/banner-3.jpg"
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "skin-routine",
    title: "Como montar uma rotina de pele simples e consistente.",
    category: "Skincare",
    author: "BERN OKULEKA",
    date: "17 Maio 2026",
    image: "/assets/images/blog-1.jpg"
  },
  {
    id: "hair-repair",
    title: "Tratamentos capilares que ajudam a recuperar brilho.",
    category: "Cabelo",
    author: "Equipa Beauty",
    date: "12 Maio 2026",
    image: "/assets/images/blog-2.jpg"
  },
  {
    id: "fragrance-guide",
    title: "Guia rápido para escolher o perfume certo.",
    category: "Perfumes",
    author: "Consultoria",
    date: "8 Maio 2026",
    image: "/assets/images/blog-3.jpg"
  },
  {
    id: "body-care",
    title: "Cuidados corporais para uma pele mais confortável.",
    category: "Corpo",
    author: "BERN OKULEKA",
    date: "2 Maio 2026",
    image: "/assets/images/blog-4.jpg"
  }
];

export const footerDirectory = [
  { title: "Skincare", links: ["Sérum", "Hidratante", "Protetor solar", "Limpeza facial", "Máscara"] },
  { title: "Cabelo", links: ["Shampoo", "Condicionador", "Máscara", "Óleos", "Finalizadores"] },
  { title: "Cosméticos", links: ["Maquilhagem", "Lábios", "Olhos", "Perfumes", "Kits"] },
  { title: "Serviços", links: ["Novidades", "Mais vendidos", "Promoções", "Contactos", "Entrega"] }
];
