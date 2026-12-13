export type Category = {
  slug: string;
  name: string;
  shortName?: string;
  description: string;
  image: string;
  sizesLabel: string;
};

export type Collection = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
};

export type ColorOption = {
  name: string;
  slug: string;
  hex: string;
};

export type ProductImage = {
  src: string;
  alt: string;
};

export type Fit = "oversize" | "boxy" | "regular" | "relajado" | "baggy" | "entallado";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  collections: string[];
  price: number;
  compareAtPrice?: number;
  description: string;
  details: string[];
  composition: string;
  care: string[];
  fit: Fit;
  modelNotes: string;
  images: ProductImage[];
  colors: ColorOption[];
  sizes: string[];
  /** Stock por variante, con clave `colorSlug:size`. */
  stock: Record<string, number>;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  bestSeller?: boolean;
  teen?: boolean;
  published: boolean;
  createdAt: string;
};

export type CartItem = {
  variantId: string;
  productSlug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  colorName: string;
  colorSlug: string;
  qty: number;
  maxQty: number;
};

export type OrderStatus = "pendiente" | "pagado" | "preparando" | "enviado" | "entregado";

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dni: string;
  };
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  shippingMethod: "domicilio" | "retiro";
  storeName?: string;
  address?: string;
  city?: string;
  province?: string;
  postalCode?: string;
  payment: "transferencia" | "mercadopago" | "gocuotas";
  couponCode?: string;
};

export type Review = {
  id: string;
  author: string;
  city: string;
  rating: number;
  text: string;
  date: string;
  product?: string;
};

export type Store = {
  id: string;
  name: string;
  line: string;
  address: string;
  city: string;
  hours: string;
  phone: string;
  mapsUrl: string;
  pickup: boolean;
  image: string;
};
