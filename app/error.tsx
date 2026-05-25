"use client";

import { RefreshCcw } from "lucide-react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const message = error.message.includes("Angola/AOA")
    ? "A regiao Angola/AOA nao esta configurada na Medusa Store API. Configure a regiao antes de operar em producao."
    : "A ligacao com a Medusa Store API falhou. Em producao nao exibimos produtos falsos. Tente novamente dentro de instantes.";

  return (
    <main className="mobile-bottom-safe">
      <section className="container-shell py-12">
        <div className="surface mx-auto max-w-xl p-8 text-center">
          <div className="mx-auto grid size-14 place-items-center rounded-full bg-red-50 text-red-700">
            <RefreshCcw size={26} />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-brand-ink">Nao foi possivel carregar a loja</h1>
          <p className="mt-3 text-sm leading-6 text-brand-muted">{message}</p>
          <button type="button" onClick={reset} className="btn-primary mt-6">
            <RefreshCcw size={17} />
            Tentar novamente
          </button>
        </div>
      </section>
    </main>
  );
}
