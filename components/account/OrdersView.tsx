import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { getStoreOrders } from "@/lib/storefront/orders";
import { formatMoney } from "@/lib/format";

export function OrdersView() {
  const orders = getStoreOrders();

  if (!orders.length) {
    return (
      <div className="surface p-8 text-center">
        <PackageSearch className="mx-auto text-brand-pink" size={34} />
        <h1 className="mt-4 text-xl font-bold text-brand-ink">Ainda não há pedidos</h1>
        <p className="mt-2 text-sm text-brand-muted">Os pedidos da produção beta aparecerão aqui.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Link key={order.id} href={`/account/orders/${order.id}`} className="surface grid gap-3 p-5 transition hover:border-brand-hover md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-bold text-brand-ink">Pedido {order.displayId ?? order.id}</h2>
            <p className="mt-1 text-sm text-brand-muted">{new Date(order.createdAt).toLocaleDateString("pt-AO")} · {order.paymentStatus}</p>
          </div>
          <p className="font-bold text-brand-pink">{formatMoney(order.total)}</p>
        </Link>
      ))}
    </div>
  );
}

