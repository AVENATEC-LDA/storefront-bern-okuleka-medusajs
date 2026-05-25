"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

export function NewsletterModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
      <button type="button" aria-label="Fechar modal" className="absolute inset-0" onClick={() => setOpen(false)} />
      <div className="relative grid w-full max-w-[760px] overflow-hidden rounded-[10px] bg-white shadow-soft md:grid-cols-[330px_1fr]">
        <button type="button" aria-label="Fechar newsletter" onClick={() => setOpen(false)} className="absolute right-4 top-4 z-10 grid size-8 place-items-center rounded bg-brand-ink text-white">
          <X size={18} />
        </button>
        <div className="relative hidden min-h-[360px] bg-brand-soft md:block">
          <Image src="/assets/images/newsletter.png" alt="Newsletter BERN OKULEKA" fill sizes="330px" className="object-cover" />
        </div>
        <form className="p-8 md:p-12">
          <h2 className="text-xl font-bold text-brand-ink">Receba novidades.</h2>
          <p className="mt-3 text-sm leading-6 text-brand-muted">
            Subscreva a BERN OKULEKA para receber lanÃ§amentos, promoÃ§Ãµes e recomendaÃ§Ãµes de beleza.
          </p>
          <input type="email" required placeholder="EndereÃ§o de email" className="mt-6 h-12 rounded-[10px] border border-brand-line px-4 text-sm outline-none focus:border-brand-pink" />
          <button type="submit" className="mt-4 rounded-[10px] bg-brand-ink px-6 py-3 text-sm font-semibold uppercase text-white transition hover:bg-brand-hover">
            Subscrever
          </button>
        </form>
      </div>
    </div>
  );
}
