import type { Metadata } from "next";
import { AuthExperience } from "@/components/account/AuthExperience";

export const metadata: Metadata = {
  title: "Criar conta | BERN OKULEKA"
};

export default function RegisterPage() {
  return (
    <main className="mobile-bottom-safe bg-brand-soft py-10">
      <section className="container-shell">
        <AuthExperience initialMode="register" />
      </section>
    </main>
  );
}

