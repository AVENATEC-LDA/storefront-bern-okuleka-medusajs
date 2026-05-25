import type { Metadata } from "next";
import { OrderDetailView } from "@/components/account/OrderDetailView";

type OrderPageProps = {
  params: Promise<{ id: string }>;
};

export const metadata: Metadata = {
  title: "Detalhe do pedido | BERN OKULEKA"
};

export default async function OrderPage({ params }: OrderPageProps) {
  const { id } = await params;
  return (
    <main className="mobile-bottom-safe">
      <section className="container-shell py-10">
        <OrderDetailView id={id} />
      </section>
    </main>
  );
}

