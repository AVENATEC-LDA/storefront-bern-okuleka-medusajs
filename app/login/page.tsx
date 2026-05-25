import type { Metadata } from "next";
import { AuthExperience } from "@/components/account/AuthExperience";

export const metadata: Metadata = {
  title: "Login | BERN OKULEKA"
};

export default function LoginPage() {
  return (
    <main className="mobile-bottom-safe bg-brand-soft py-10">
      <section className="container-shell">
        <AuthExperience initialMode="login" />
      </section>
    </main>
  );
}

