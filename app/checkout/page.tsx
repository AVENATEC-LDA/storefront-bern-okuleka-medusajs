import type { Metadata } from "next";
import { CheckoutExperience } from "@/components/checkout/CheckoutExperience";

export const metadata: Metadata = {
  title: "Checkout | BERN OKULEKA"
};

export default function CheckoutPage() {
  return (
    <main className="mobile-bottom-safe container-shell py-10">
      <h1 className="mb-7 text-3xl font-bold text-brand-ink">Checkout</h1>
      <CheckoutExperience />
    </main>
  );
}
