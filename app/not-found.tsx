import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-shell grid min-h-[50vh] place-items-center py-20 text-center">
      <div>
        <h1 className="text-3xl font-bold text-brand-ink">Página não encontrada</h1>
        <p className="mt-3 text-brand-muted">A experiência principal da loja já está disponível na homepage.</p>
        <Link href="/" className="mt-6 inline-block rounded-[10px] bg-brand-pink px-6 py-3 text-sm font-bold uppercase text-white">
          Voltar à loja
        </Link>
      </div>
    </main>
  );
}
