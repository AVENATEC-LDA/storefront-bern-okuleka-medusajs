import Link from "next/link";
import { AlertTriangle, CheckCircle2, Clock } from "lucide-react";

const copy = {
  pending: {
    icon: Clock,
    title: "Checkout pendente",
    text: "O pedido foi recebido e aguarda confirmação do pagamento. Esta tela está preparada para polling, callbacks e webhooks futuros."
  },
  success: {
    icon: CheckCircle2,
    title: "Pedido confirmado",
    text: "Recebemos a confirmação inicial do pedido. Em produção real, o estado final virá do backend commerce e do gateway."
  },
  failed: {
    icon: AlertTriangle,
    title: "Falha no pagamento",
    text: "Não foi possível confirmar o pagamento. Pode tentar novamente ou escolher outro método."
  }
};

export function CheckoutStatusView({ status, reference }: { status: keyof typeof copy; reference?: string }) {
  const item = copy[status];
  const Icon = item.icon;

  return (
    <main className="mobile-bottom-safe">
      <section className="container-shell py-12">
        <div className="surface mx-auto max-w-xl p-8 text-center">
          <Icon className="mx-auto text-brand-pink" size={42} />
          <h1 className="mt-5 text-2xl font-bold text-brand-ink">{item.title}</h1>
          <p className="mt-3 text-sm leading-6 text-brand-muted">{item.text}</p>
          {reference ? <p className="mt-4 rounded-[10px] bg-brand-soft p-3 text-sm font-semibold text-brand-ink">Referência: {reference}</p> : null}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link href="/loja" className="btn-secondary">Continuar comprando</Link>
            <Link href="/account/orders" className="btn-primary">Ver pedidos</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

