import { site, siteUrl, stores } from "./config";
import { commerce } from "./config";
import type { Product } from "./types";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    legalName: site.legalName,
    url: siteUrl("/"),
    logo: siteUrl("/icon.svg"),
    email: site.email,
    sameAs: [site.instagram, site.tiktok],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${site.whatsapp}`,
        contactType: "customer service",
        availableLanguage: ["Spanish"],
      },
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: siteUrl("/"),
    inLanguage: "es-AR",
    potentialAction: {
      "@type": "SearchAction",
      target: siteUrl("/buscar?q={search_term_string}"),
      "query-input": "required name=search_term_string",
    },
  };
}

export function storesJsonLd() {
  return stores.map((store) => ({
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: `${site.name} — ${store.name}`,
    image: siteUrl(store.image),
    address: {
      "@type": "PostalAddress",
      streetAddress: store.address,
      addressLocality: site.city,
      addressRegion: site.province,
      addressCountry: "AR",
    },
    telephone: `+${site.whatsapp}`,
    openingHours: "Mo-Sa 10:00-20:00",
    url: siteUrl("/"),
  }));
}

export function productJsonLd(product: Product) {
  const prices = product.sizes
    .flatMap((size) => product.colors.map((color) => product.stock[`${color.slug}:${size}`] ?? 0))
    .filter((quantity) => quantity > 0);

  const inStock = prices.length > 0;

  // El envío gratis aplica desde un monto mínimo: solo se declara tasa 0 si el producto lo alcanza.
  const freeShipping = product.price >= commerce.freeShippingFrom;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((img) => siteUrl(img.src)),
    description: product.description,
    sku: product.id.toUpperCase(),
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      url: siteUrl(`/producto/${product.slug}`),
      priceCurrency: "ARS",
      price: product.price,
      availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: site.legalName },
      priceValidUntil: "2027-12-31",
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "AR",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: commerce.returnDays,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
      ...(freeShipping
        ? {
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "ARS" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "AR" },
            },
          }
        : {}),
    },
    // Con datos de ejemplo no se publica calificación: los buscadores solo deben
    // recibir `aggregateRating` calculado sobre reseñas reales.
    ...(!site.isDemo
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: siteUrl(item.href),
    })),
  };
}
