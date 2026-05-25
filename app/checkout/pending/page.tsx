import type { Metadata } from "next";
import { CheckoutStatusView } from "@/components/checkout/CheckoutStatusView";

export const metadata: Metadata = {
  title: "Checkout pendente | BERN OKULEKA"
};

export default async function PendingPage({ searchParams }: { searchParams: Promise<{ payment?: string }> }) {
  const params = await searchParams;
  return <CheckoutStatusView status="pending" reference={params.payment} />;
}
