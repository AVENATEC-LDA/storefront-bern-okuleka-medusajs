import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStoreOrderById } from "@/lib/storefront/orders";
import { formatMoney } from "@/lib/format";

export function OrderDetailView({ id }: { id: string }) {
  const order = getStoreOrderById(id);
  if (!order) notFound();

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="surface p-5">
        <h1 className="text-2xl font-bold text-brand-ink">Pedido {order.displayId ?? order.id}</h1>
        <p className="mt-2 text-sm text-brand-muted">Estado: {order.status} · Pagamento: {order.paymentStatus}</p>
        <div className="mt-6 space-y-3">
          {order.items.map((item) => (
            <article key={item.id} className="grid grid-cols-[72px_1fr_auto] gap-3 rounded-[10px] border border-brand-line p-3">
              <div className="relative size-[72px] overflow-hidden rounded-md bg-brand-soft">
                <Image src={item.thumbnail?.url ?? "/assets/images/products/1.jpg"} alt={item.title} fill sizes="72px" className="object-cover" />
              </div>
              <div>
                <p className="font-semibold text-brand-ink">{item.title}</p>
                <p className="mt-1 text-sm text-brand-muted">Qtd. {item.quantity}</p>
              </div>
              <p className="font-bold text-brand-pink">{formatMoney(item.total)}</p>
            </article>
          ))}
        </div>
      </section>
      <aside className="surface h-fit p-5">
        <h2 className="font-bold text-brand-ink">Resumo</h2>
        <div className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between text-brand-muted"><span>Subtotal</span><span>{formatMoney(order.subtotal)}</span></div>
          <div className="flex justify-between text-brand-muted"><span>Entrega</span><span>{formatMoney(order.shippingTotal)}</span></div>
          <div className="flex justify-between border-t border-brand-line pt-3 text-lg font-bold text-brand-ink"><span>Total</span><span>{formatMoney(order.total)}</span></div>
        </div>
        <Link href="/account/orders" className="btn-secondary mt-5 w-full">Voltar aos pedidos</Link>
      </aside>
    </div>
  );
}

