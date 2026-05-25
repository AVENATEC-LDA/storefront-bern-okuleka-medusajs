import type { Metadata } from "next";
import { CheckoutStatusView } from "@/components/checkout/CheckoutStatusView";

export const metadata: Metadata = {
  title: "Pedido confirmado | BERN OKULEKA"
};

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const params = await searchParams;
  return <CheckoutStatusView status="success" reference={params.order} />;
}
