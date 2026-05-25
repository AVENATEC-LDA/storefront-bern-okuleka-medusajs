import type { Metadata } from "next";
import { AuthExperience } from "@/components/account/AuthExperience";

export const metadata: Metadata = {
  title: "Minha conta | BERN OKULEKA"
};

export default function AccountPage() {
  return (
    <main className="mobile-bottom-safe">
      <section className="border-b border-brand-line bg-brand-soft py-10">
        <div className="container-shell">
          <p className="mb-2 text-sm font-semibold uppercase text-brand-pink">BERN OKULEKA</p>
          <h1 className="text-3xl font-bold text-brand-ink">Minha conta</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-muted">
            Entre, crie conta ou recupere o acesso com uma experiência preparada para autenticação social e MedusaJS.
          </p>
        </div>
      </section>

      <section className="container-shell py-10">
        <AuthExperience />
      </section>
    </main>
  );
}
