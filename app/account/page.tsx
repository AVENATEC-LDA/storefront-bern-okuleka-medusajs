import type { Metadata } from "next";
import { AccountDashboard } from "@/components/account/AccountDashboard";

export const metadata: Metadata = {
  title: "Minha conta | BERN OKULEKA"
};

export default function AccountPage() {
  return (
    <main className="mobile-bottom-safe">
      <section className="container-shell py-10">
        <AccountDashboard />
      </section>
    </main>
  );
}

