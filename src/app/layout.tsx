import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site, siteUrl } from "@/lib/config";
import { Analytics } from "@/components/site/analytics";

const fraunces = localFont({
  src: "../../public/fonts/fraunces-latin.woff2",
  variable: "--font-fraunces",
  weight: "300 600",
  style: "normal",
  display: "swap",
  preload: true,
});

const interTight = localFont({
  src: "../../public/fonts/inter-tight-latin.woff2",
  variable: "--font-inter-tight",
  weight: "400 600",
  style: "normal",
  display: "swap",
  preload: true,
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
  themeColor: "#0a0c0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${fraunces.variable} ${interTight.variable}`}>
      <body className="grain">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
