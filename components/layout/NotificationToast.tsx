"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useState } from "react";

export function NotificationToast() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed bottom-24 left-4 z-30 flex w-[300px] max-w-[calc(100vw-32px)] items-center gap-3 rounded-[10px] border border-brand-line bg-white p-3 shadow-soft md:bottom-7">
      <button type="button" aria-label="Fechar notificação" onClick={() => setVisible(false)} className="absolute right-2 top-2 text-brand-muted hover:text-brand-hover">
        <X size={16} />
      </button>
      <div className="relative h-[70px] w-20 shrink-0 overflow-hidden rounded-md bg-brand-soft">
        <Image src="/assets/images/products/perfume.jpg" alt="Perfume Signature Soft Musk" fill sizes="80px" className="object-cover" />
      </div>
      <div className="pr-4">
        <p className="text-xs text-brand-muted">Alguém acabou de comprar</p>
        <p className="line-clamp-1 text-sm font-semibold text-brand-ink">Perfume Signature Soft Musk</p>
        <p className="mt-1 text-xs text-brand-muted">há 2 minutos</p>
      </div>
    </div>
  );
}
