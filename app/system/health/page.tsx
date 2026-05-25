import type { Metadata } from "next";
import { CheckCircle2, CircleAlert, CircleX } from "lucide-react";
import { getMedusaCategories } from "@/lib/medusa/categories";
import { createCart, setShippingAddress } from "@/lib/medusa/cart";
import { getMedusaProducts } from "@/lib/medusa/products";
import { getMedusaRegions } from "@/lib/medusa/regions";
import { listShippingOptions } from "@/lib/medusa/shipping";
import type { StoreCategory, StoreRegion, StoreShippingMethod } from "@/types/storefront";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "System Health | BERN OKULEKA"
};

type HealthStatus = "ok" | "warn" | "error";

type HealthCheck = {
  label: string;
  status: HealthStatus;
  detail: string;
};

function findAngolaRegion(regions: StoreRegion[]) {
  return regions.find((region) => {
    const currencyOk = region.currencyCode.toUpperCase() === "AOA";
    const countryOk = region.countryCodes.includes("ao");
    const nameOk = region.name.toLowerCase().includes("angola");
    return currencyOk && (countryOk || nameOk);
  });
}

function statusIcon(status: HealthStatus) {
  if (status === "ok") return <CheckCircle2 size={20} className="text-[#31966a]" />;
  if (status === "warn") return <CircleAlert size={20} className="text-[#b98522]" />;
  return <CircleX size={20} className="text-red-700" />;
}

async function buildHealthReport() {
  const checks: HealthCheck[] = [];
  let regions: StoreRegion[] = [];
  let categories: StoreCategory[] = [];
  let shippingOptions: StoreShippingMethod[] = [];
  let angolaRegion: StoreRegion | undefined;
  let cartId: string | undefined;
  let productCount: number | undefined;

  try {
    regions = await getMedusaRegions();
    checks.push({ label: "Medusa API", status: "ok", detail: `${regions.length} regiao(oes) retornada(s).` });
  } catch (error) {
    checks.push({ label: "Medusa API", status: "error", detail: error instanceof Error ? error.message : "Falha ao contactar Medusa Store API." });
    return { checks, regions, categories, shippingOptions, productCount };
  }

  angolaRegion = findAngolaRegion(regions);
  checks.push(
    angolaRegion
      ? { label: "Regiao Angola/AOA", status: "ok", detail: `${angolaRegion.name} (${angolaRegion.currencyCode}) encontrada.` }
      : { label: "Regiao Angola/AOA", status: "error", detail: "Regiao Angola com moeda AOA nao encontrada." }
  );

  try {
    categories = await getMedusaCategories({ limit: 100 });
    checks.push(
      categories.length
        ? { label: "Categorias", status: "ok", detail: `${categories.length} categoria(s): ${categories.map((category) => category.name).join(", ")}.` }
        : { label: "Categorias", status: "warn", detail: "Nenhuma categoria retornada pela Medusa." }
    );
  } catch (error) {
    checks.push({ label: "Categorias", status: "error", detail: error instanceof Error ? error.message : "Falha ao carregar categorias." });
  }

  try {
    productCount = (await getMedusaProducts({ limit: 1 })).length;
    checks.push(
      productCount > 0
        ? { label: "Produtos", status: "ok", detail: "Existem produtos reais publicados no catalogo." }
        : { label: "Produtos", status: "warn", detail: "Nenhum produto real retornado. Empty states devem aparecer no storefront." }
    );
  } catch (error) {
    checks.push({ label: "Produtos", status: "error", detail: error instanceof Error ? error.message : "Falha ao consultar produtos." });
  }

  if (!angolaRegion) {
    checks.push({ label: "Cart API", status: "error", detail: "Cart nao testado porque Angola/AOA nao foi encontrada." });
    checks.push({ label: "Shipping options", status: "error", detail: "Shipping nao testado porque Angola/AOA nao foi encontrada." });
    return { checks, regions, categories, shippingOptions, productCount };
  }

  try {
    const cart = await createCart(angolaRegion.id);
    cartId = cart.id;
    checks.push({ label: "Cart API", status: "ok", detail: `Carrinho temporario criado: ${cart.id}.` });

    const addressedCart = await setShippingAddress(cart.id, {
      firstName: "Health",
      lastName: "Check",
      address1: "Centralidade KK 5000, Bloco C",
      address2: "Kilamba",
      city: "Luanda",
      province: "Luanda",
      countryCode: "AO",
      phone: "+244 946 718 952"
    });

    shippingOptions = await listShippingOptions(addressedCart.id, addressedCart.currencyCode);
    checks.push(
      shippingOptions.length
        ? { label: "Shipping options", status: "ok", detail: `${shippingOptions.length} metodo(s): ${shippingOptions.map((option) => option.name).join(", ")}.` }
        : { label: "Shipping options", status: "error", detail: "Nenhum metodo de entrega disponivel para esta regiao." }
    );
  } catch (error) {
    checks.push({ label: cartId ? "Shipping options" : "Cart API", status: "error", detail: error instanceof Error ? error.message : "Falha ao validar carrinho/shipping." });
  }

  return { checks, regions, categories, shippingOptions, productCount };
}

export default async function SystemHealthPage() {
  const report = await buildHealthReport();

  return (
    <main className="mobile-bottom-safe">
      <section className="border-b border-brand-line bg-brand-soft py-10">
        <div className="container-shell">
          <p className="mb-2 text-sm font-semibold uppercase text-brand-pink">BERN OKULEKA</p>
          <h1 className="text-3xl font-bold text-brand-ink">System Health</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-muted">
            Diagnostico interno do storefront contra a Medusa Store API Angola/AOA.
          </p>
        </div>
      </section>

      <section className="container-shell py-10">
        <div className="grid gap-4">
          {report.checks.map((check) => (
            <article key={check.label} className="surface flex items-start gap-4 p-5">
              <div className="mt-0.5">{statusIcon(check.status)}</div>
              <div>
                <h2 className="font-bold text-brand-ink">{check.label}</h2>
                <p className="mt-1 text-sm leading-6 text-brand-muted">{check.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
