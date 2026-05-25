import type { Metadata } from "next";
import { CheckoutStatusView } from "@/components/checkout/CheckoutStatusView";

export const metadata: Metadata = {
  title: "Pagamento falhou | BERN OKULEKA"
};

export default async function FailedPage({ searchParams }: { searchParams: Promise<{ payment?: string }> }) {
  const params = await searchParams;
  return <CheckoutStatusView status="failed" reference={params.payment} />;
}
