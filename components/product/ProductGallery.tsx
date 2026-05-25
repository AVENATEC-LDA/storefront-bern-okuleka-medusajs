"use client";

import Image from "next/image";
import { useState } from "react";
import type { StoreImage } from "@/types/storefront";

export function ProductGallery({ images, name }: { images: StoreImage[]; name: string }) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-[10px] border border-brand-line bg-brand-soft">
        <Image src={activeImage.url} alt={activeImage.alt ?? name} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      {images.length > 1 ? (
        <div className="has-scrollbar flex gap-3 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
            key={`${image.url}-${index}`}
              type="button"
              onClick={() => setActiveImage(image)}
              className={`relative size-20 shrink-0 overflow-hidden rounded-[10px] border bg-brand-soft transition ${
              activeImage.url === image.url ? "border-brand-pink" : "border-brand-line"
              }`}
            >
              <Image src={image.url} alt={image.alt ?? `${name} ${index + 1}`} fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
