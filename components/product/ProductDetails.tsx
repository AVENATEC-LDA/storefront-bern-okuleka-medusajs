"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { StoreProduct } from "@/types/storefront";

const panels = [
  { id: "description", title: "Descrição" },
  { id: "benefits", title: "Benefícios" },
  { id: "usage", title: "Como usar" },
  { id: "ingredients", title: "Ingredientes" },
  { id: "shipping", title: "Entrega e devoluções" }
];

export function ProductDetails({ product }: { product: StoreProduct }) {
  const [openPanel, setOpenPanel] = useState("description");

  return (
    <section className="container-shell pb-12">
      <div className="surface overflow-hidden">
        {panels.map((panel) => {
          const open = openPanel === panel.id;
          return (
            <div key={panel.id} className="border-b border-brand-line last:border-b-0">
              <button
                type="button"
                onClick={() => setOpenPanel(open ? "" : panel.id)}
                className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-brand-ink"
              >
                {panel.title}
                <ChevronDown size={18} className={`transition ${open ? "rotate-180" : ""}`} />
              </button>
              {open ? <div className="px-5 pb-5 text-sm leading-7 text-brand-muted">{renderPanel(panel.id, product)}</div> : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function renderPanel(panelId: string, product: StoreProduct) {
  if (panelId === "description") {
    return <p>{product.description ?? "Produto selecionado para a curadoria premium da BERN OKULEKA."}</p>;
  }

  if (panelId === "benefits") {
    return (
      <ul className="list-inside list-disc space-y-1">
        {(product.benefits ?? ["Produto original", "Selecionado pela BERN OKULEKA"]).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  if (panelId === "usage") {
    return (
      <ol className="list-inside list-decimal space-y-1">
        {(product.usage ?? ["Usar conforme orientação da embalagem."]).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    );
  }

  if (panelId === "ingredients") {
    return <p>{product.ingredients ?? "Informação de ingredientes a confirmar com o fornecedor."}</p>;
  }

  return (
    <p>
      {product.deliveryNote ?? "Entrega calculada no checkout."} Trocas e devoluções seguem a política da loja e dependem do estado do produto.
    </p>
  );
}
