import type { Metadata } from "next";
import { WishlistView } from "@/components/wishlist/WishlistView";

export const metadata: Metadata = {
  title: "Wishlist | BERN OKULEKA"
};

export default function WishlistPage() {
  return (
    <main className="mobile-bottom-safe container-shell py-10">
      <h1 className="mb-7 text-3xl font-bold text-brand-ink">Wishlist</h1>
      <WishlistView />
    </main>
  );
}
