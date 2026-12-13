import type { ColorOption, Product } from "../types";

export const ADULT_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL"];
export const CORE_SIZES = ["S", "M", "L", "XL", "XXL"];
export const PANTS_SIZES = ["36", "38", "40", "42", "44", "46", "48", "50", "52"];
export const SHOE_SIZES = ["38", "39", "40", "41", "42", "43", "44", "45"];
export const TEEN_SIZES = ["10", "12", "14", "16", "18"];
export const ONE_SIZE = ["U"];

const NEGRO: ColorOption = { name: "Negro", slug: "negro", hex: "#0B0B0B" };
const BLANCO: ColorOption = { name: "Blanco", slug: "blanco", hex: "#F4F1EC" };
const CRUDO: ColorOption = { name: "Crudo", slug: "crudo", hex: "#E4D9C6" };
const GRIS_PERLA: ColorOption = { name: "Gris perla", slug: "gris-perla", hex: "#C6C2B9" };
const GRIS_TOPO: ColorOption = { name: "Gris topo", slug: "gris-topo", hex: "#8C8880" };
const GRIS_NEVADO: ColorOption = { name: "Gris nevado", slug: "gris-nevado", hex: "#B7B6B1" };
const AZUL: ColorOption = { name: "Azul", slug: "azul", hex: "#2F4460" };
const AZUL_CLARO: ColorOption = { name: "Azul claro", slug: "azul-claro", hex: "#89A2BE" };
const ARENA: ColorOption = { name: "Arena", slug: "arena", hex: "#C8B69A" };
const MARRON: ColorOption = { name: "Marrón", slug: "marron", hex: "#594636" };
const TINTA: ColorOption = { name: "Tinta", slug: "tinta", hex: "#1B1B1B" };

function makeStock(colors: ColorOption[], sizes: string[], levels: number[]): Record<string, number> {
  const stock: Record<string, number> = {};
  colors.forEach((color, colorIndex) => {
    sizes.forEach((size, sizeIndex) => {
      const level = levels[sizeIndex] ?? 4;
      stock[`${color.slug}:${size}`] = Math.max(0, level - (colorIndex > 0 ? colorIndex * 2 : 0));
    });
  });
  return stock;
}

const image = (src: string, alt: string) => ({ src, alt });

export const products: Product[] = [
  {
    id: "p-01",
    slug: "remera-over-bruma",
    name: "Remera Over Bruma",
    category: "remeras",
    collections: ["nuevo-ingreso", "basicos", "verano"],
    price: 53_400,
    description:
      "Remera de calce oversize en algodón peinado, con estampa racing al frente y caída amplia desde el hombro. Pensada para usar suelta, con el ruedo afuera o adentro.",
    details: [
      "Calce oversize con hombro caído",
      "Estampa frontal de inspiración racing",
      "Cuello redondo reforzado",
      "Ruedo recto",
    ],
    composition: "100% algodón peinado 24/1",
    care: ["Lavar a máquina a 30°C", "No usar lavandina", "Planchar del revés", "Secar en sombra"],
    fit: "oversize",
    modelNotes: "El modelo mide 1,80 m y usa talle L.",
    images: [
      image("/images/product-tee-01.jpg", "Remera oversize blanca TRAZA"),
      image("/images/look-01.jpg", "Remera oversize TRAZA usada en la calle"),
    ],
    colors: [NEGRO, BLANCO],
    sizes: ADULT_SIZES,
    stock: makeStock([NEGRO, BLANCO], ADULT_SIZES, [0, 5, 8, 9, 6, 4, 2, 1]),
    rating: 4.9,
    reviewCount: 128,
    isNew: true,
    bestSeller: true,
    published: true,
    createdAt: "2026-12-08",
  },
  {
    id: "p-02",
    slug: "remera-boxy-distrito",
    name: "Remera Boxy Distrito",
    category: "remeras",
    collections: ["nuevo-ingreso", "basicos"],
    price: 66_700,
    description:
      "Boxy fit de algodón pesado con estampa tipográfica y detalle de strass. Un poco más corta y más ancha que la Over, para llevar sobre jean baggy o tiro alto.",
    details: [
      "Calce boxy, más corto y ancho",
      "Strass aplicado en la tipografía",
      "Algodón de gramaje alto",
      "No transparenta",
    ],
    composition: "100% algodón 26/1",
    care: ["Lavar a mano o programa delicado", "No planchar sobre el strass", "Secar en sombra"],
    fit: "boxy",
    modelNotes: "La modelo mide 1,72 m y usa talle M.",
    images: [
      image("/images/product-tee-02.jpg", "Remera boxy negra TRAZA"),
      image("/images/category-tees.jpg", "Remeras TRAZA en perchero"),
    ],
    colors: [NEGRO, GRIS_NEVADO],
    sizes: CORE_SIZES,
    stock: makeStock([NEGRO, GRIS_NEVADO], CORE_SIZES, [0, 4, 7, 5, 3]),
    rating: 4.8,
    reviewCount: 64,
    isNew: true,
    published: true,
    createdAt: "2026-12-06",
  },
  {
    id: "p-03",
    slug: "buzo-frecuencia",
    name: "Buzo Frecuencia",
    category: "buzos",
    collections: ["nuevo-ingreso", "invierno", "esenciales"],
    price: 60_000,
    description:
      "Buzo de frisa premium con capucha forrada y estampa full print. Abriga sin sumar volumen y mantiene la forma después de cada lavado.",
    details: [
      "Frisa premium con interior abrigado",
      "Capucha de doble tela",
      "Puños y cintura con elastano",
      "Estampa full print",
    ],
    composition: "80% algodón, 20% poliéster",
    care: ["Lavar a máquina a 30°C", "No secar a máquina", "Planchar del revés"],
    fit: "oversize",
    modelNotes: "El modelo mide 1,84 m y usa talle XL.",
    images: [
      image("/images/product-hoodie-01.jpg", "Buzo con capucha gris TRAZA"),
      image("/images/look-02.jpg", "Buzo TRAZA en look urbano"),
    ],
    colors: [GRIS_PERLA, GRIS_TOPO],
    sizes: ADULT_SIZES,
    stock: makeStock([GRIS_PERLA, GRIS_TOPO], ADULT_SIZES, [1, 6, 9, 8, 6, 4, 2, 0]),
    rating: 4.9,
    reviewCount: 91,
    bestSeller: true,
    published: true,
    createdAt: "2026-12-04",
  },
  {
    id: "p-04",
    slug: "buzo-crew-hueso",
    name: "Buzo Crew Hueso",
    category: "buzos",
    collections: ["basicos", "invierno", "esenciales"],
    price: 58_000,
    description:
      "Crew neck de frisa liviana en tono hueso. El básico que combina con todo: lo usás solo, sobre remera o debajo de una campera.",
    details: [
      "Cuello redondo con refuerzo",
      "Frisa liviana de tacto suave",
      "Calce regular",
      "Costuras reforzadas en hombros",
    ],
    composition: "100% algodón frisado",
    care: ["Lavar a máquina a 30°C", "Secar en sombra", "Planchar a temperatura media"],
    fit: "regular",
    modelNotes: "La modelo mide 1,75 m y usa talle S.",
    images: [
      image("/images/product-sweat-01.jpg", "Buzo crew neck crudo TRAZA"),
      image("/images/look-03.jpg", "Buzo crew TRAZA en editorial"),
    ],
    colors: [CRUDO, NEGRO],
    sizes: ADULT_SIZES,
    stock: makeStock([CRUDO, NEGRO], ADULT_SIZES, [2, 7, 9, 7, 5, 3, 1, 1]),
    rating: 4.7,
    reviewCount: 43,
    isNew: true,
    published: true,
    createdAt: "2026-12-02",
  },
  {
    id: "p-05",
    slug: "campera-moto-sombra",
    name: "Campera Moto Sombra",
    category: "camperas",
    collections: ["invierno", "esenciales"],
    price: 100_000,
    description:
      "Campera moto de símil cuero con cierres metálicos y forro interior. Estructura firme, calce al cuerpo y todos los detalles donde tienen que estar.",
    details: [
      "Símil cuero de tacto mate",
      "Cierres metálicos en mangas y frente",
      "Forro interior",
      "Bolsillos con cierre",
    ],
    composition: "PU 100% · Forro 100% poliéster",
    care: ["Limpiar con paño húmedo", "No lavar a máquina", "No planchar"],
    fit: "regular",
    modelNotes: "El modelo mide 1,82 m y usa talle L.",
    images: [
      image("/images/product-jacket-01.jpg", "Campera moto negra TRAZA"),
      image("/images/look-02.jpg", "Campera moto TRAZA en la calle"),
    ],
    colors: [NEGRO, MARRON],
    sizes: CORE_SIZES,
    stock: makeStock([NEGRO, MARRON], CORE_SIZES, [0, 3, 6, 4, 2]),
    rating: 4.8,
    reviewCount: 57,
    bestSeller: true,
    published: true,
    createdAt: "2026-11-28",
  },
  {
    id: "p-06",
    slug: "campera-denim-ruta",
    name: "Campera Denim Ruta",
    category: "camperas",
    collections: ["denim", "invierno"],
    price: 118_000,
    compareAtPrice: 139_000,
    description:
      "Campera de denim rígido con lavado medio y calce relajado. Pensada para gastarse con el uso: cuanto más la usás, mejor cae.",
    details: [
      "Denim rígido de 12 oz",
      "Calce relajado con hombro caído",
      "Bolsillos frontales y botones metálicos",
      "Lavado medio",
    ],
    composition: "100% algodón",
    care: ["Lavar poco y a mano", "No usar secadora", "Secar en sombra"],
    fit: "relajado",
    modelNotes: "El modelo mide 1,78 m y usa talle M.",
    images: [
      image("/images/product-jacket-02.jpg", "Campera de denim TRAZA"),
      image("/images/look-01.jpg", "Campera denim TRAZA en look editorial"),
    ],
    colors: [AZUL, NEGRO],
    sizes: ADULT_SIZES,
    stock: makeStock([AZUL, NEGRO], ADULT_SIZES, [1, 4, 6, 5, 3, 2, 0, 0]),
    rating: 4.6,
    reviewCount: 31,
    published: true,
    createdAt: "2026-11-22",
  },
  {
    id: "p-07",
    slug: "jean-regular-634",
    name: "Jean Regular 634",
    category: "denim",
    collections: ["denim", "esenciales"],
    price: 86_700,
    description:
      "Jean de denim con calce recto y lavado negro desgastado. Cómodo desde el primer uso, sin perder estructura.",
    details: [
      "Calce recto regular",
      "Tiro medio",
      "Denim con elastano",
      "Lavado negro desgastado",
    ],
    composition: "98% algodón, 2% elastano",
    care: ["Lavar del revés a 30°C", "No usar secadora", "Planchar del revés"],
    fit: "regular",
    modelNotes: "El modelo mide 1,81 m, usa talle 42 y calza 42.",
    images: [
      image("/images/product-denim-01.jpg", "Jeans TRAZA apilados"),
      image("/images/product-denim-02.jpg", "Jean regular TRAZA"),
    ],
    colors: [NEGRO, AZUL],
    sizes: PANTS_SIZES,
    stock: makeStock([NEGRO, AZUL], PANTS_SIZES, [2, 6, 9, 8, 7, 5, 3, 2, 1]),
    rating: 4.9,
    reviewCount: 112,
    bestSeller: true,
    published: true,
    createdAt: "2026-11-18",
  },
  {
    id: "p-08",
    slug: "jean-baggy-663",
    name: "Jean Baggy 663",
    category: "denim",
    collections: ["denim", "nuevo-ingreso"],
    price: 89_900,
    description:
      "Baggy de denim azul claro con caída ancha y tiro alto. El corte que pedimos durante meses: suelto, largo y sin exagerar.",
    details: [
      "Calce baggy",
      "Tiro alto",
      "Pierna ancha con caída recta",
      "Lavado azul claro",
    ],
    composition: "100% algodón",
    care: ["Lavar a mano", "No usar secadora", "Secar en sombra"],
    fit: "baggy",
    modelNotes: "El modelo mide 1,83 m, usa talle 44 y calza 43.",
    images: [
      image("/images/product-denim-02.jpg", "Jean baggy azul TRAZA"),
      image("/images/product-denim-03.jpg", "Jean baggy TRAZA en detalle"),
    ],
    colors: [AZUL_CLARO, NEGRO],
    sizes: PANTS_SIZES,
    stock: makeStock([AZUL_CLARO, NEGRO], PANTS_SIZES, [0, 3, 6, 7, 8, 6, 4, 2, 1]),
    rating: 4.7,
    reviewCount: 48,
    isNew: true,
    published: true,
    createdAt: "2026-12-07",
  },
  {
    id: "p-09",
    slug: "jean-mom-186",
    name: "Jean Mom 186",
    category: "denim",
    collections: ["denim", "verano"],
    price: 79_900,
    description:
      "Jean mom de tiro alto y pierna afinada, con lavado gris nevado. Un clásico que no depende de la temporada.",
    details: [
      "Calce mom",
      "Tiro alto",
      "Pierna afinada al tobillo",
      "Lavado gris nevado",
    ],
    composition: "99% algodón, 1% elastano",
    care: ["Lavar del revés a 30°C", "No usar secadora"],
    fit: "entallado",
    modelNotes: "La modelo mide 1,70 m y usa talle 40.",
    images: [
      image("/images/product-denim-03.jpg", "Jean mom gris TRAZA"),
      image("/images/product-denim-01.jpg", "Denim TRAZA"),
    ],
    colors: [GRIS_NEVADO, AZUL],
    sizes: PANTS_SIZES,
    stock: makeStock([GRIS_NEVADO, AZUL], PANTS_SIZES, [1, 5, 8, 7, 5, 4, 2, 1, 0]),
    rating: 4.8,
    reviewCount: 73,
    published: true,
    createdAt: "2026-11-12",
  },
  {
    id: "p-10",
    slug: "bermuda-mom-186",
    name: "Bermuda Mom 186",
    category: "denim",
    collections: ["verano", "denim"],
    price: 40_000,
    description:
      "Bermuda de jean con corte mom y ruedo deshilachado. Para los días de calor en los que el jean largo no tiene sentido.",
    details: ["Corte mom", "Tiro alto", "Ruedo deshilachado", "Bolsillos delanteros y traseros"],
    composition: "100% algodón",
    care: ["Lavar del revés", "No usar secadora"],
    fit: "regular",
    modelNotes: "La modelo mide 1,68 m y usa talle 38.",
    images: [
      image("/images/product-denim-02.jpg", "Bermuda mom TRAZA"),
      image("/images/product-denim-03.jpg", "Bermuda denim TRAZA"),
    ],
    colors: [GRIS_NEVADO, AZUL_CLARO],
    sizes: PANTS_SIZES.slice(0, 7),
    stock: makeStock([GRIS_NEVADO, AZUL_CLARO], PANTS_SIZES.slice(0, 7), [2, 5, 6, 4, 3, 1, 0]),
    rating: 4.5,
    reviewCount: 22,
    published: true,
    createdAt: "2026-11-08",
  },
  {
    id: "p-11",
    slug: "zapatilla-court-90",
    name: "Zapatilla Court 90",
    category: "calzado",
    collections: ["nuevo-ingreso", "esenciales", "verano"],
    price: 74_900,
    description:
      "Zapatilla baja de lona con suela vulcanizada y puntera de goma. Liviana, flexible y fácil de combinar con denim.",
    details: ["Capellada de lona", "Suela vulcanizada", "Plantilla acolchada", "Cordones de algodón"],
    composition: "Lona de algodón · Suela de goma",
    care: ["Limpiar con cepillo suave", "No lavar a máquina"],
    fit: "regular",
    modelNotes: "Calza normal. Si estás entre dos talles, elegí el mayor.",
    images: [
      image("/images/product-shoe-01.jpg", "Zapatilla de lona TRAZA"),
      image("/images/product-shoe-02.jpg", "Zapatilla TRAZA en detalle"),
    ],
    colors: [ARENA, NEGRO],
    sizes: SHOE_SIZES,
    stock: makeStock([ARENA, NEGRO], SHOE_SIZES, [2, 4, 6, 7, 6, 4, 3, 1]),
    rating: 4.8,
    reviewCount: 39,
    isNew: true,
    published: true,
    createdAt: "2026-12-05",
  },
  {
    id: "p-12",
    slug: "zapatilla-high-top",
    name: "Zapatilla High Top",
    category: "calzado",
    collections: ["esenciales", "verano"],
    price: 82_900,
    description:
      "Zapatilla alta de caña reforzada y suela de goma. Más presencia, misma comodidad de siempre.",
    details: ["Caña alta acolchada", "Suela de goma", "Ojales metálicos", "Plantilla extraíble"],
    composition: "Lona y gamuza sintética · Suela de goma",
    care: ["Limpiar con paño húmedo", "No lavar a máquina"],
    fit: "regular",
    modelNotes: "Calza normal.",
    images: [
      image("/images/product-shoe-02.jpg", "Zapatilla alta TRAZA"),
      image("/images/product-shoe-01.jpg", "Zapatilla TRAZA"),
    ],
    colors: [BLANCO, NEGRO],
    sizes: SHOE_SIZES,
    stock: makeStock([BLANCO, NEGRO], SHOE_SIZES, [1, 3, 5, 6, 5, 4, 2, 1]),
    rating: 4.6,
    reviewCount: 27,
    published: true,
    createdAt: "2026-11-25",
  },
  {
    id: "p-13",
    slug: "rinonera-nodo",
    name: "Riñonera Nodo",
    category: "accesorios",
    collections: ["esenciales", "verano"],
    price: 38_900,
    description:
      "Riñonera de nylon resistente con cierre principal y bolsillo interno. Se usa a la cintura o cruzada.",
    details: ["Nylon resistente al agua", "Cierre principal y bolsillo interno", "Correa regulable", "Hebillas plásticas reforzadas"],
    composition: "Nylon 100%",
    care: ["Limpiar con paño húmedo", "No lavar a máquina"],
    fit: "regular",
    modelNotes: "Medidas: 30 × 14 × 6 cm.",
    images: [
      image("/images/product-bag-01.jpg", "Riñonera negra TRAZA"),
      image("/images/look-01.jpg", "Riñonera TRAZA en look urbano"),
    ],
    colors: [NEGRO, GRIS_TOPO],
    sizes: ONE_SIZE,
    stock: { "negro:U": 14, "gris-topo:U": 7 },
    rating: 4.7,
    reviewCount: 18,
    published: true,
    createdAt: "2026-11-15",
  },
  {
    id: "p-14",
    slug: "anteojos-solar-90",
    name: "Anteojos Solar 90",
    category: "accesorios",
    collections: ["verano", "esenciales"],
    price: 29_900,
    description:
      "Anteojos de sol de acetato con lente negra y protección UV400. Marco rectangular, el clásico que funciona con todo.",
    details: ["Marco de acetato", "Lente con protección UV400", "Incluye funda y paño", "Bisagras metálicas"],
    composition: "Acetato · Lente de policarbonato",
    care: ["Limpiar con el paño incluido", "Guardar en su funda"],
    fit: "regular",
    modelNotes: "Medidas: 14,5 cm de frente · 5 cm de lente.",
    images: [
      image("/images/product-glasses-01.jpg", "Anteojos de sol TRAZA"),
      image("/images/look-03.jpg", "Anteojos TRAZA en editorial"),
    ],
    colors: [TINTA, MARRON],
    sizes: ONE_SIZE,
    stock: { "tinta:U": 9, "marron:U": 4 },
    rating: 4.4,
    reviewCount: 11,
    published: true,
    createdAt: "2026-11-02",
  },
  {
    id: "p-15",
    slug: "remera-teen-pulso",
    name: "Remera Teen Pulso",
    category: "remeras",
    collections: ["basicos", "verano"],
    price: 42_000,
    description:
      "Remera de calce relajado para la línea adolescentes, del talle 10 al 18. Algodón suave y estampa al frente.",
    details: ["Calce relajado", "Estampa frontal", "Cuello reforzado", "Talle 10 al 18"],
    composition: "100% algodón",
    care: ["Lavar a máquina a 30°C", "Secar en sombra"],
    fit: "relajado",
    modelNotes: "El modelo mide 1,58 m y usa talle 14.",
    images: [
      image("/images/category-teen.jpg", "Remera teen TRAZA"),
      image("/images/product-tee-02.jpg", "Remera TRAZA"),
    ],
    colors: [NEGRO, BLANCO],
    sizes: TEEN_SIZES,
    stock: makeStock([NEGRO, BLANCO], TEEN_SIZES, [6, 8, 7, 5, 3]),
    rating: 4.8,
    reviewCount: 16,
    teen: true,
    published: true,
    createdAt: "2026-12-01",
  },
  {
    id: "p-16",
    slug: "buzo-teen-base",
    name: "Buzo Teen Base",
    category: "buzos",
    collections: ["invierno", "esenciales"],
    price: 52_000,
    description:
      "Buzo crew neck de la línea adolescentes, talle 10 al 18. Frisa liviana para usar todo el año.",
    details: ["Frisa liviana", "Cuello redondo", "Puños elastizados", "Talle 10 al 18"],
    composition: "80% algodón, 20% poliéster",
    care: ["Lavar a máquina a 30°C", "No usar secadora"],
    fit: "regular",
    modelNotes: "La modelo mide 1,55 m y usa talle 12.",
    images: [
      image("/images/product-sweat-01.jpg", "Buzo teen TRAZA"),
      image("/images/look-01.jpg", "Buzo TRAZA en look"),
    ],
    colors: [CRUDO, NEGRO],
    sizes: TEEN_SIZES,
    stock: makeStock([CRUDO, NEGRO], TEEN_SIZES, [4, 6, 5, 4, 2]),
    rating: 4.6,
    reviewCount: 9,
    teen: true,
    published: true,
    createdAt: "2026-11-20",
  },
];

export const getProduct = (slug: string): Product | undefined =>
  products.find((product) => product.slug === slug);

export const getProductById = (id: string): Product | undefined =>
  products.find((product) => product.id === id);

export const getProductsByCategory = (category: string): Product[] =>
  products.filter((product) => product.published && (product.category === category || (category === "adolescentes" && product.teen)));

export const getProductsByCollection = (collection: string): Product[] =>
  products.filter((product) => product.published && product.collections.includes(collection));

export const getNewProducts = (limit = 8): Product[] =>
  products
    .filter((product) => product.published && product.isNew)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);

export const getBestSellers = (limit = 4): Product[] =>
  products.filter((product) => product.published && product.bestSeller).slice(0, limit);

export const getRelatedProducts = (product: Product, limit = 3): Product[] => {
  const sameCategory = products.filter(
    (candidate) => candidate.published && candidate.slug !== product.slug && candidate.category === product.category,
  );
  const sameCollection = products.filter(
    (candidate) =>
      candidate.published &&
      candidate.slug !== product.slug &&
      candidate.category !== product.category &&
      candidate.collections.some((collection) => product.collections.includes(collection)),
  );
  return [...sameCategory, ...sameCollection].slice(0, limit);
};

export const variantKey = (colorSlug: string, size: string): string => `${colorSlug}:${size}`;

export const stockFor = (product: Product, colorSlug: string, size: string): number =>
  product.stock[variantKey(colorSlug, size)] ?? 0;

export const productInStock = (product: Product): boolean =>
  Object.values(product.stock).some((quantity) => quantity > 0);

export const totalStock = (product: Product): number =>
  Object.values(product.stock).reduce((total, quantity) => total + quantity, 0);

export const allSizes = [...new Set(products.flatMap((product) => product.sizes))];
export const allColors = [
  ...new Map(
    products.flatMap((product) => product.colors).map((color) => [color.slug, color]),
  ).values(),
];
