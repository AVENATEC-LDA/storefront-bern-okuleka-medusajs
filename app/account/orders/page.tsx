import type { Metadata } from "next";
import { OrdersView } from "@/components/account/OrdersView";

export const metadata: Metadata = {
  title: "Pedidos | BERN OKULEKA"
};

export default function OrdersPage() {
  return (
    <main className="mobile-bottom-safe">
      <section className="container-shell py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-brand-ink">Histórico de pedidos</h1>
          <p className="mt-2 text-sm text-brand-muted">Estados preparados para operação beta e integração futura com Medusa.</p>
        </div>
        <OrdersView />
      </section>
    </main>
  );
}

