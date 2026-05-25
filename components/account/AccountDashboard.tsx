import Link from "next/link";
import { LogOut, MapPin, Package, User } from "lucide-react";
import { getStoreCustomer } from "@/lib/storefront/customer";
import { getStoreOrders } from "@/lib/storefront/orders";
import { formatMoney } from "@/lib/format";

export function AccountDashboard() {
  const customer = getStoreCustomer();
  const orders = getStoreOrders();
  const lastOrder = orders[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="surface h-fit p-5">
        <div className="grid size-12 place-items-center rounded-full bg-brand-blush text-brand-pink">
          <User size={22} />
        </div>
        <h2 className="mt-3 font-bold text-brand-ink">{customer.firstName} {customer.lastName}</h2>
        <p className="mt-1 text-sm text-brand-muted">{customer.email}</p>
        <div className="mt-5 grid gap-2">
          <Link href="/account/orders" className="btn-secondary justify-start"><Package size={17} /> Pedidos</Link>
          <Link href="/account/addresses" className="btn-secondary justify-start"><MapPin size={17} /> Endereços</Link>
          <Link href="/login" className="btn-secondary justify-start text-brand-muted"><LogOut size={17} /> Terminar sessão</Link>
        </div>
      </aside>

      <section className="space-y-6">
        <div className="surface p-5">
          <h1 className="text-2xl font-bold text-brand-ink">Minha conta</h1>
          <p className="mt-2 text-sm leading-6 text-brand-muted">Perfil beta preparado para autenticação, endereços, pedidos e histórico real quando a API commerce estiver ativa.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="surface-soft p-5"><p className="text-sm text-brand-muted">Pedidos</p><p className="mt-2 text-2xl font-bold text-brand-ink">{orders.length}</p></div>
          <div className="surface-soft p-5"><p className="text-sm text-brand-muted">Endereços</p><p className="mt-2 text-2xl font-bold text-brand-ink">{customer.shippingAddresses?.length ?? 0}</p></div>
          <div className="surface-soft p-5"><p className="text-sm text-brand-muted">Último total</p><p className="mt-2 text-2xl font-bold text-brand-ink">{lastOrder ? formatMoney(lastOrder.total) : "0 Kz"}</p></div>
        </div>
      </section>
    </div>
  );
}

