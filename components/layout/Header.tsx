"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Heart, Home, Menu, Search, ShoppingBag, Store, User, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IconButton } from "@/components/ui/IconButton";
import { useStore } from "@/components/providers/StoreProvider";
import { FacebookIcon, InstagramIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import type { StoreCategory } from "@/types/storefront";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Categorias", href: "/loja" },
  { label: "Skincare", href: "/categorias/cuidados-de-pele" },
  { label: "Cabelo", href: "/categorias/cabelo" },
  { label: "Perfumes", href: "/categorias/perfumes" },
  { label: "Blog", href: "#blog" },
  { label: "Contactos", href: "#footer" }
];

export function Header({ categories }: { categories: StoreCategory[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(categories[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const { cartCount, wishlistCount } = useStore();
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href.startsWith("#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <header className="relative z-30 bg-white">
        <div className="hidden border-b border-brand-line py-3 text-xs text-brand-muted md:block">
          <div className="container-shell flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <SocialIcon href="#" label="Facebook"><FacebookIcon /></SocialIcon>
              <SocialIcon href="#" label="Instagram"><InstagramIcon /></SocialIcon>
              <SocialIcon href="#" label="Whatsapp"><WhatsappIcon /></SocialIcon>
            </div>
            <p className="text-center"><b className="text-brand-ink">Entrega grátis</b> esta semana em encomendas acima de 55.000 Kz</p>
            <div className="flex items-center gap-3">
              <select className="bg-transparent outline-none"><option>AOA Kz</option><option>USD $</option></select>
              <select className="bg-transparent outline-none"><option>Português</option><option>English</option></select>
            </div>
          </div>
        </div>

        <div className="border-b border-brand-line bg-white/95 py-5 shadow-[0_8px_28px_rgba(41,12,12,0.04)] backdrop-blur">
          <div className="container-shell grid grid-cols-[1fr_auto] items-center gap-5 md:grid-cols-[96px_1fr_auto_auto]">
            <Link href="/" className="block">
              <Image
                src="/assets/images/logo/bern-desktop-logo.png"
                alt="BERN OKULEKA"
                width={120}
                height={160}
                priority
                className="hidden h-20 w-auto md:block"
              />
              <Image
                src="/assets/images/logo/bern-mobile-logo.png"
                alt="BERN OKULEKA"
                width={360}
                height={54}
                priority
                className="h-auto w-[180px] md:hidden"
              />
            </Link>

            <button
              type="button"
              aria-label="Abrir menu"
              onClick={() => setMenuOpen(true)}
              className="grid size-11 place-items-center rounded-[10px] border border-brand-line text-brand-ink transition hover:border-brand-hover hover:text-brand-hover md:hidden"
            >
              <Menu size={24} />
            </button>

            <form action="/loja" className="relative order-3 col-span-2 md:order-none md:col-span-1">
              <input
                type="search"
                name="q"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Pesquisar produto..."
                className="premium-input h-12 w-full pr-20"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Limpar pesquisa"
                  onClick={() => setQuery("")}
                  className="absolute right-11 top-1/2 grid size-8 -translate-y-1/2 place-items-center text-brand-muted transition hover:text-brand-hover"
                >
                  <X size={16} />
                </button>
              ) : null}
              <button type="submit" aria-label="Buscar" className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center text-brand-ink hover:text-brand-hover">
                <Search size={21} />
              </button>
            </form>

            <div className="hidden rounded-xl border border-brand-cocoa/60 bg-brand-cream px-5 py-3 shadow-card lg:block">
              <p className="text-[11px] font-semibold uppercase leading-tight text-[#3a2720]">PRECISA DE AJUDA? LIGUE-NOS:</p>
              <a href="tel:+244946718952" className="mt-1 block text-sm font-bold leading-tight text-brand-ink">
                +244 946 718 952
              </a>
            </div>

            <div className="ml-auto hidden items-center gap-2 md:flex">
              <Link href="/account"><IconButton label="Conta" icon={User} /></Link>
              <Link href="/wishlist"><IconButton label="Wishlist" icon={Heart} count={wishlistCount} /></Link>
              <Link href="/carrinho"><IconButton label="Carrinho" icon={ShoppingBag} count={cartCount} /></Link>
            </div>
          </div>
        </div>

        <nav className="hidden border-b border-[#ead8d8] bg-brand-blush lg:block">
          <div className="container-shell">
            <ul className="flex items-center justify-center gap-9">
              {navItems.map((item) => (
                <li key={item.label} className="group relative py-4">
                  <Link
                    href={item.href}
                    className={`text-sm font-semibold uppercase transition hover:text-brand-hover ${
                      isActive(item.href) ? "text-brand-pink" : "text-brand-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.label === "Categorias" ? (
                    <div className="invisible absolute left-1/2 top-full grid w-[820px] -translate-x-1/2 grid-cols-4 gap-6 rounded-b-[10px] border border-brand-line bg-white p-7 opacity-0 shadow-soft transition group-hover:visible group-hover:opacity-100">
                      {categories.slice(0, 4).map((category) => (
                        <div key={category.id}>
                          <Link href={`/categorias/${category.handle}`} className="mb-3 block border-b border-brand-line pb-2 text-sm font-semibold text-brand-ink hover:text-brand-hover">{category.name}</Link>
                          <ul className="space-y-2">
                            {category.children?.map((child) => (
                              <li key={child.name}>
                                <Link href={`/loja?category=${encodeURIComponent(category.name)}&q=${encodeURIComponent(child.name)}`} className="text-sm text-brand-muted transition hover:text-brand-hover">{child.name}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-line bg-white/95 px-3 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 shadow-[0_-4px_18px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-5 items-end gap-1">
          <MobileNavItem href="/carrinho" label="Carrinho" active={isActive("/carrinho")}>
            <IconButton label="Carrinho" icon={ShoppingBag} count={cartCount} className={isActive("/carrinho") ? "text-brand-pink" : ""} />
          </MobileNavItem>
          <MobileNavItem href="/loja" label="Loja" active={isActive("/loja")}>
            <IconButton label="Loja" icon={Store} className={isActive("/loja") ? "text-brand-pink" : ""} />
          </MobileNavItem>
          <Link href="/" className={`grid size-12 place-items-center rounded-full text-white shadow-soft transition hover:bg-brand-hover ${isActive("/") ? "bg-brand-hover" : "bg-brand-pink"}`} aria-label="Home" title="Home">
            <Home size={24} />
          </Link>
          <MobileNavItem href="/wishlist" label="Wishlist" active={isActive("/wishlist")}>
            <IconButton label="Wishlist" icon={Heart} count={wishlistCount} className={isActive("/wishlist") ? "text-brand-pink" : ""} />
          </MobileNavItem>
          <MobileNavItem href="/account" label="Conta" active={isActive("/account")}>
            <IconButton label="Conta" icon={User} className={isActive("/account") ? "text-brand-pink" : ""} />
          </MobileNavItem>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-black/50 transition ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setMenuOpen(false)}
      />
      <aside className={`fixed left-0 top-0 z-50 h-dvh w-[320px] max-w-[85vw] overflow-y-auto bg-white p-5 transition duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-6 flex items-center justify-between">
          <span className="text-lg font-bold text-brand-pink">Menu</span>
          <button type="button" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} className="grid size-9 place-items-center text-brand-ink">
            <X size={22} />
          </button>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3">
          {[
            { href: "/loja", label: "Loja", icon: Store },
            { href: "/carrinho", label: "Carrinho", icon: ShoppingBag, count: cartCount },
            { href: "/wishlist", label: "Wishlist", icon: Heart, count: wishlistCount },
            { href: "/conta", label: "Conta", icon: User }
          ].map((item) => {
            const ItemIcon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="relative flex items-center gap-3 rounded-[10px] border border-brand-line p-3 text-sm font-semibold text-brand-ink transition hover:border-brand-hover hover:text-brand-hover"
              >
                <ItemIcon size={18} />
                {item.label}
                {typeof item.count === "number" && item.count > 0 ? (
                  <span className="absolute right-2 top-2 grid min-w-4 place-items-center rounded-full bg-brand-pink px-1 text-[10px] leading-4 text-white">
                    {item.count}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>

        <Link
          href="tel:+244946718952"
          onClick={() => setMenuOpen(false)}
          className="mb-6 block rounded-[10px] border border-[#3a2720] p-4"
        >
          <span className="block text-[11px] font-semibold uppercase text-[#3a2720]">Precisa de ajuda?</span>
          <span className="mt-1 block text-sm font-bold text-brand-ink">+244 946 718 952</span>
        </Link>

        <ul className="space-y-1">
          {categories.map((category) => {
            const open = openCategory === category.id;
            return (
              <li key={category.id} className="border-b border-brand-line py-2">
                <button type="button" onClick={() => setOpenCategory(open ? null : category.id)} className="flex w-full items-center justify-between py-2 text-sm font-semibold text-brand-ink">
                  {category.name}
                  <ChevronDown size={18} className={`transition ${open ? "rotate-180" : ""}`} />
                </button>
                {open ? (
                  <ul className="space-y-2 pb-3 pl-3">
                    {category.children?.map((child) => (
                      <li key={child.name} className="flex justify-between text-sm text-brand-muted">
                        <Link href={`/loja?category=${encodeURIComponent(category.name)}&q=${encodeURIComponent(child.name)}`} onClick={() => setMenuOpen(false)}>{child.name}</Link>
                        <span>{child.productCount ?? 0}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className="grid size-8 place-items-center rounded-md bg-brand-soft text-brand-muted transition hover:bg-brand-hover hover:text-white"
    >
      {children}
    </Link>
  );
}

function MobileNavItem({
  href,
  label,
  active,
  children
}: {
  href: string;
  label: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="grid justify-items-center gap-0.5">
      {children}
      <span className={`text-[10px] font-semibold leading-none ${active ? "text-brand-pink" : "text-brand-muted"}`}>
        {label}
      </span>
    </Link>
  );
}
