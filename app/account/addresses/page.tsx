import type { Metadata } from "next";
import { AddressesView } from "@/components/account/AddressesView";

export const metadata: Metadata = {
  title: "Endereços | BERN OKULEKA"
};

export default function AddressesPage() {
  return (
    <main className="mobile-bottom-safe">
      <section className="container-shell py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-brand-ink">Endereços</h1>
          <p className="mt-2 text-sm text-brand-muted">Moradas preparadas para sincronização futura com a conta commerce.</p>
        </div>
        <AddressesView />
      </section>
    </main>
  );
}

