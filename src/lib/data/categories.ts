import type { Category, Collection } from "../types";

export const categories: Category[] = [
  {
    slug: "remeras",
    name: "Remeras",
    description: "Oversize, boxy y entalladas. La base de todo look.",
    image: "/images/category-tees.jpg",
    sizesLabel: "XS al 4XL",
  },
  {
    slug: "buzos",
    name: "Buzos y sweaters",
    description: "Frisa premium, crew necks y capuchas con caída.",
    image: "/images/product-hoodie-01.jpg",
    sizesLabel: "XS al 4XL",
  },
  {
    slug: "camperas",
    name: "Camperas",
    description: "Moto, denim y abrigo para la calle.",
    image: "/images/product-jacket-01.jpg",
    sizesLabel: "S al XXL",
  },
  {
    slug: "denim",
    name: "Denim y pantalones",
    description: "Regular, baggy y mom. Denim que aguanta.",
    image: "/images/product-denim-01.jpg",
    sizesLabel: "36 al 52",
  },
  {
    slug: "calzado",
    name: "Calzado",
    description: "Zapatillas de lona y suela vulcanizada.",
    image: "/images/product-shoe-01.jpg",
    sizesLabel: "38 al 45",
  },
  {
    slug: "accesorios",
    name: "Accesorios",
    description: "Riñoneras y anteojos para cerrar el look.",
    image: "/images/product-bag-01.jpg",
    sizesLabel: "Talle único",
  },
  {
    slug: "adolescentes",
    name: "Adolescentes",
    description: "Del talle 10 al 18. Misma actitud, otra medida.",
    image: "/images/category-teen.jpg",
    sizesLabel: "10 al 18",
  },
];

export const collections: Collection[] = [
  {
    slug: "nuevo-ingreso",
    name: "Nuevo ingreso",
    tagline: "Diciembre 2026",
    description: "Lo último que entró al local. Stock limitado y sin reposición inmediata.",
    image: "/images/look-01.jpg",
  },
  {
    slug: "esenciales",
    name: "Esenciales",
    tagline: "Todo el año",
    description: "Las prendas que usás hasta que se gastan. Básicos con calce propio.",
    image: "/images/product-sweat-01.jpg",
  },
  {
    slug: "denim",
    name: "Denim",
    tagline: "Jean sobre jean",
    description: "Regular, baggy y mom. Lavados que envejecen bien.",
    image: "/images/product-denim-01.jpg",
  },
  {
    slug: "invierno",
    name: "Invierno",
    tagline: "Abrigo real",
    description: "Frisa, camperas y capas que abrigan sin sumar volumen.",
    image: "/images/product-hoodie-01.jpg",
  },
  {
    slug: "verano",
    name: "Verano",
    tagline: "Menos capas",
    description: "Remeras, bermudas y calzado para el calor.",
    image: "/images/product-tee-01.jpg",
  },
  {
    slug: "basicos",
    name: "Básicos",
    tagline: "El uniforme",
    description: "Remeras y buzos que resuelven cualquier día.",
    image: "/images/category-tees.jpg",
  },
];

export const getCategory = (slug: string): Category | undefined =>
  categories.find((category) => category.slug === slug);

export const getCollection = (slug: string): Collection | undefined =>
  collections.find((collection) => collection.slug === slug);
