import Image from "next/image";
import Link from "next/link";
import { getStoreBanners } from "@/lib/storefront/content";

export function HeroBanner() {
  const banners = getStoreBanners();
  return (
    <section className="bg-gradient-to-b from-brand-cream to-white py-7">
      <div className="container-shell">
        <div className="has-scrollbar flex snap-x gap-4 overflow-x-auto pb-2">
          {banners.map((banner) => (
            <article key={banner.id} className="relative h-[360px] min-w-full snap-start overflow-hidden rounded-2xl bg-brand-soft shadow-floating sm:h-[430px]">
              <Image src={banner.image} alt={banner.title} fill priority sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/70 to-transparent" />
              <div className="absolute inset-y-0 left-0 flex w-full max-w-[590px] flex-col justify-center p-8 sm:p-12 lg:p-16">
                <p className="mb-3 w-fit rounded-full bg-brand-blush px-4 py-2 text-sm font-bold uppercase text-brand-pink shadow-inset">{banner.eyebrow}</p>
                <h1 className="max-w-[420px] text-[34px] font-bold leading-tight text-brand-ink sm:text-5xl">{banner.title}</h1>
                <p className="mt-3 text-lg text-brand-muted md:text-xl">{banner.text}</p>
                <Link href={banner.href} className="btn-primary mt-5 w-fit">
                  {banner.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
