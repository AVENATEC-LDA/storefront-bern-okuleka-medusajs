import Image from "next/image";
import Link from "next/link";
import { Headphones, PackageCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { getStoreBlogPosts } from "@/lib/storefront/content";
import { SectionTitle } from "@/components/ui/SectionTitle";

const services = [
  { icon: Truck, title: "Entrega rápida", desc: "Luanda e províncias" },
  { icon: PackageCheck, title: "Produtos originais", desc: "Seleção verificada" },
  { icon: Headphones, title: "Suporte", desc: "Atendimento dedicado" },
  { icon: RotateCcw, title: "Troca simples", desc: "Condições transparentes" },
  { icon: ShieldCheck, title: "Pagamento seguro", desc: "Checkout preparado" }
];

export function InfoPanels() {
  const blogPosts = getStoreBlogPosts();
  return (
    <>
      <section className="bg-brand-cream/70 py-12">
        <div className="container-shell grid gap-7 lg:grid-cols-[1fr_1.35fr_1fr]">
          <div>
            <SectionTitle>Testemunho</SectionTitle>
            <article className="surface p-7 text-center">
              <Image src="/assets/images/testimonial-1.jpg" alt="Cliente BERN OKULEKA" width={80} height={80} className="mx-auto rounded-full" />
              <h3 className="mt-4 text-base font-semibold text-brand-ink">Maria Fernandes</h3>
              <p className="text-sm text-brand-muted">Cliente verificada</p>
              <p className="mt-4 text-sm leading-6 text-brand-muted">
                Produtos bem embalados, entrega rápida e uma curadoria que facilita escolher cuidados de beleza para o dia a dia.
              </p>
            </article>
          </div>

          <article className="relative min-h-[360px] overflow-hidden rounded-2xl shadow-floating">
            <Image src="/assets/images/cta-banner.jpg" alt="Oferta BERN OKULEKA" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 grid place-items-center bg-black/10 p-6">
              <div className="rounded-2xl bg-white/90 p-7 text-center shadow-floating backdrop-blur">
                <p className="mx-auto mb-3 w-fit rounded bg-brand-ink px-3 py-1 text-xs font-bold uppercase text-white">25% desconto</p>
                <h2 className="text-2xl font-bold text-brand-ink">Coleção glow care</h2>
                <p className="mt-2 text-sm text-brand-muted">a partir de 8.700 Kz</p>
                <Link href="/promocoes" className="mt-4 inline-block text-sm font-bold uppercase text-brand-pink">
                  Comprar agora
                </Link>
              </div>
            </div>
          </article>

          <div>
            <SectionTitle>Serviços</SectionTitle>
            <div className="surface p-5">
              {services.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-center gap-4 py-3">
                  <Icon className="text-brand-pink" size={28} />
                  <div>
                    <h3 className="text-sm font-semibold text-brand-ink">{title}</h3>
                    <p className="text-xs text-brand-muted">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="blog" className="bg-white py-12">
        <div className="container-shell">
          <div className="mb-7 flex items-end justify-between gap-4 border-b border-brand-line pb-3">
            <div>
              <p className="text-xs font-bold uppercase text-brand-pink">Conteúdo</p>
              <h2 className="text-xl font-bold text-brand-ink">Guia de beleza</h2>
            </div>
            <Link href="#" className="hidden text-sm font-bold uppercase text-brand-pink transition hover:text-brand-hover sm:block">
              Ver artigos
            </Link>
          </div>
          <div className="has-scrollbar flex gap-5 overflow-x-auto pb-2">
            {blogPosts.map((post) => (
              <article key={post.id} className="interactive-card min-w-[280px] flex-1 overflow-hidden">
                <div className="relative aspect-[1.42] overflow-hidden bg-brand-soft">
                  <Image src={post.image} alt={post.title} fill sizes="(min-width: 1024px) 25vw, 80vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <Link href="#" className="text-sm font-medium text-brand-pink">{post.category}</Link>
                  <h3 className="mt-2 line-clamp-2 text-base font-semibold text-brand-ink">{post.title}</h3>
                  <p className="mt-2 text-sm text-brand-muted">Por {post.author} / {post.date}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
