import { MapPin } from "lucide-react";
import { getCustomerAddresses } from "@/lib/storefront/customer";

export function AddressesView() {
  const addresses = getCustomerAddresses();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {addresses.map((address, index) => (
        <article key={`${address.address1}-${index}`} className="surface p-5">
          <MapPin className="text-brand-pink" size={22} />
          <h2 className="mt-3 font-bold text-brand-ink">Endereço {index + 1}</h2>
          <p className="mt-2 text-sm leading-6 text-brand-muted">{address.address1}</p>
          <p className="text-sm text-brand-muted">{address.city}, {address.province}</p>
          <p className="text-sm text-brand-muted">{address.phone}</p>
        </article>
      ))}
    </div>
  );
}

