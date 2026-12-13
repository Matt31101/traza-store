import { CartProvider } from "@/lib/cart-context";
import { AnnouncementBar } from "@/components/site/announcement-bar";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { CartDrawer } from "@/components/site/cart-drawer";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { ScrollProgress } from "@/components/site/fx";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-xs focus:uppercase focus:tracking-widest focus:text-paper"
      >
        Saltar al contenido
      </a>
      <AnnouncementBar />
      <Header />
      <ScrollProgress />
      <main id="contenido">{children}</main>
      <Footer />
      <CartDrawer />
      <WhatsAppButton />
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
    </CartProvider>
  );
}
