export type Category = {
  id: string;
  name: string;
  slug: string;
  count: number;
  icon: string;
  image?: string;
  children?: { name: string; count: number }[];
};

export type Product = {
  id: string;
  name: string;
  brand?: string;
  slug: string;
  category: string;
  image: string;
  hoverImage?: string;
  price: number;
  compareAtPrice?: number;
  rating?: number;
  badge?: "sale" | "new" | "hot";
  stock?: number;
  description?: string;
  gallery?: string[];
  variants?: {
    size?: string[];
    scent?: string[];
    tone?: string[];
  };
  benefits?: string[];
  usage?: string[];
  ingredients?: string;
  deliveryNote?: string;
};

export type Banner = {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  image: string;
};

export type BlogPost = {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  image: string;
};
