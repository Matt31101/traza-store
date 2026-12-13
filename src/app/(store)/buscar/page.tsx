import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchView } from "@/components/search/search-view";
import { siteUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "Buscar",
  description: "Buscá productos en TRAZA.",
  robots: { index: false, follow: true },
  alternates: { canonical: siteUrl("/buscar") },
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="container-x py-16 md:py-24">
          <div className="mx-auto h-10 w-64 animate-pulse bg-paper-deep" />
          <h1 className="sr-only">¿Qué estás buscando?</h1>
        </div>
      }
    >
      <SearchView />
    </Suspense>
  );
}
