import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site, siteUrl } from "@/lib/config";
import { Analytics } from "@/components/site/analytics";

/* Dirección visual editorial monocroma cálida (misma familia que CESTLAVIE):
   Archivo para UI y titulares en mayúsculas; Instrument Serif para acentos
   en itálica y títulos de sección. */
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),  title: {
    default: "TRAZA — Indumentaria urbana | Mar del Plata",
    template: "%s | TRAZA",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "indumentaria urbana",
    "ropa oversize",
    "jean baggy",
    "remeras oversize",
    "camperas",
    "Mar del Plata",
    "tienda de ropa online",
    "TRAZA",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl("/"),
    siteName: site.name,
    title: "TRAZA — Indumentaria urbana",
    description: site.description,
    images: [{ url: siteUrl("/images/og-traza.png"), width: 1200, height: 630, alt: "TRAZA — Indumentaria urbana" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TRAZA — Indumentaria urbana",
    description: site.description,
    images: [siteUrl("/images/og-traza.png")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "shopping",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12100e",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${archivo.variable} ${instrumentSerif.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
