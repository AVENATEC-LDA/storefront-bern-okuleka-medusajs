import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { bernSans } from "./fonts";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { NewsletterModal } from "@/components/layout/NewsletterModal";
import { NotificationToast } from "@/components/layout/NotificationToast";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { QuickViewProvider } from "@/components/providers/QuickViewProvider";
import { MiniCartProvider } from "@/components/providers/MiniCartProvider";
import { RegionProvider } from "@/components/providers/RegionProvider";
import { getCategories } from "@/lib/storefront/catalog";
import { getDefaultRegion, getRegionById } from "@/lib/medusa/regions";
import { regionCookieName } from "@/lib/storefront/region-storage";

export const metadata: Metadata = {
  title: "BERN OKULEKA | Cosméticos, beleza e cuidados pessoais",
  description: "Storefront premium da BERN OKULEKA para cosméticos, beleza, skincare, perfumes e cuidados pessoais.",
  keywords: ["BERN OKULEKA", "cosméticos", "beleza", "skincare", "perfumes", "cuidados pessoais", "Angola"],
  openGraph: {
    title: "BERN OKULEKA",
    description: "Loja de cosméticos, beleza e cuidados pessoais.",
    type: "website",
    locale: "pt_AO"
  }
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [categories, region] = await Promise.all([
    getCategories().catch(() => []),
    getInitialRegion().catch(() => null)
  ]);

  return (
    <html lang="pt-AO">
      <body className={`${bernSans.variable} font-sans antialiased`} suppressHydrationWarning>
        <RegionProvider initialRegion={region}>
          <StoreProvider>
            <ToastProvider>
              <MiniCartProvider>
                <QuickViewProvider>
                  <NewsletterModal />
                  <NotificationToast />
                  <Header categories={categories} />
                  {children}
                  <Footer />
                </QuickViewProvider>
              </MiniCartProvider>
            </ToastProvider>
          </StoreProvider>
        </RegionProvider>
      </body>
    </html>
  );
}

async function getInitialRegion() {
  const cookieStore = await cookies();
  const regionId = cookieStore.get(regionCookieName)?.value;
  if (!regionId) return getDefaultRegion();

  return (await getRegionById(regionId)) ?? getDefaultRegion();
}
