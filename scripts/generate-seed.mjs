// Genera supabase/seed.sql a partir del catálogo demo en TypeScript.
// Uso: node scripts/generate-seed.mjs
//
// Node 24 puede importar archivos .ts directamente (type stripping), así que
// copiamos los módulos de datos a scripts/.tmp y los importamos desde ahí.
// Los imports de tipos (`import type`) se eliminan en el proceso, por eso no
// hace falta resolver `../types`.

import { mkdirSync, copyFileSync, writeFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const tmp = join(here, ".tmp");

rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });

for (const file of ["products.ts", "categories.ts", "reviews.ts"]) {
  copyFileSync(join(root, "src/lib/data", file), join(tmp, file));
}
copyFileSync(join(root, "src/lib/config.ts"), join(tmp, "config.ts"));

const load = (file) => import(pathToFileURL(join(tmp, file)).href);
const { products } = await load("products.ts");
const { categories, collections } = await load("categories.ts");
const { reviews } = await load("reviews.ts");
const { stores } = await load("config.ts");

const q = (value) => (value === null || value === undefined ? "null" : `'${String(value).replace(/'/g, "''")}'`);
const qArr = (items) => (items?.length ? `array[${items.map(q).join(", ")}]::text[]` : "array[]::text[]");

const lines = [];
lines.push("-- TRAZA — datos demo");
lines.push("-- Generado con `node scripts/generate-seed.mjs` a partir de src/lib/data/*.ts");
lines.push("-- Ejecutar después de 0001_init.sql. Es idempotente para catálogo,");
lines.push("-- tiendas y variantes: actualiza por slug / clave única.");
lines.push("-- Ojo: reemplaza las imágenes y las reseñas demo (no toca pedidos).");
lines.push("");
lines.push("set client_encoding = 'UTF8';");
lines.push("begin;");
lines.push("");
lines.push("delete from public.product_collections;");
lines.push("delete from public.product_images;");
lines.push("delete from public.reviews;");
lines.push("");

lines.push("-- Categorías");
for (const [index, category] of categories.entries()) {
  lines.push(
    `insert into public.categories (slug, name, description, image_path, sizes_label, position) values (${q(
      category.slug,
    )}, ${q(category.name)}, ${q(category.description)}, ${q(category.image)}, ${q(
      category.sizesLabel,
    )}, ${index}) on conflict (slug) do update set name = excluded.name, description = excluded.description, image_path = excluded.image_path, sizes_label = excluded.sizes_label, position = excluded.position;`,
  );
}
lines.push("");

lines.push("-- Colecciones");
for (const [index, collection] of collections.entries()) {
  lines.push(
    `insert into public.collections (slug, name, tagline, description, image_path, position) values (${q(
      collection.slug,
    )}, ${q(collection.name)}, ${q(collection.tagline)}, ${q(collection.description)}, ${q(
      collection.image,
    )}, ${index}) on conflict (slug) do update set name = excluded.name, tagline = excluded.tagline, description = excluded.description, image_path = excluded.image_path, position = excluded.position;`,
  );
}
lines.push("");

lines.push("-- Locales");
for (const [index, store] of stores.entries()) {
  lines.push(
    `insert into public.stores (slug, name, line, address, city, hours, phone, maps_url, pickup, image_path, position) values (${q(
      store.id,
    )}, ${q(store.name)}, ${q(store.line)}, ${q(store.address)}, ${q(store.city)}, ${q(
      store.hours,
    )}, ${q(store.phone)}, ${q(store.mapsUrl)}, ${store.pickup ? "true" : "false"}, ${q(
      store.image,
    )}, ${index}) on conflict (slug) do update set name = excluded.name, line = excluded.line, address = excluded.address, city = excluded.city, hours = excluded.hours, phone = excluded.phone, maps_url = excluded.maps_url, pickup = excluded.pickup, image_path = excluded.image_path, position = excluded.position;`,
  );
}
lines.push("");

lines.push("-- Productos");
for (const product of products) {
  lines.push(
    `insert into public.products (slug, name, category_id, price, compare_at_price, description, details, composition, care, fit, model_notes, rating, review_count, is_new, best_seller, teen, published, created_at) values (${q(
      product.slug,
    )}, ${q(product.name)}, (select id from public.categories where slug = ${q(
      product.category,
    )}), ${product.price}, ${product.compareAtPrice ?? "null"}, ${q(product.description)}, ${qArr(
      product.details,
    )}, ${q(product.composition)}, ${qArr(product.care)}, ${q(product.fit)}, ${q(
      product.modelNotes,
    )}, ${product.rating}, ${product.reviewCount}, ${product.isNew ? "true" : "false"}, ${
      product.bestSeller ? "true" : "false"
    }, ${product.teen ? "true" : "false"}, ${product.published ? "true" : "false"}, ${q(
      product.createdAt,
    )}) on conflict (slug) do update set name = excluded.name, category_id = excluded.category_id, price = excluded.price, compare_at_price = excluded.compare_at_price, description = excluded.description, details = excluded.details, composition = excluded.composition, care = excluded.care, fit = excluded.fit, model_notes = excluded.model_notes, rating = excluded.rating, review_count = excluded.review_count, is_new = excluded.is_new, best_seller = excluded.best_seller, teen = excluded.teen, published = excluded.published, created_at = excluded.created_at;`,
  );
}
lines.push("");

lines.push("-- Imágenes de producto");
for (const product of products) {
  for (const [index, image] of product.images.entries()) {
    lines.push(
      `insert into public.product_images (product_id, src, alt, position) select id, ${q(image.src)}, ${q(
        image.alt,
      )}, ${index} from public.products where slug = ${q(product.slug)};`,
    );
  }
}
lines.push("");

lines.push("-- Variantes y stock");
for (const product of products) {
  for (const color of product.colors) {
    for (const size of product.sizes) {
      const stock = product.stock[`${color.slug}:${size}`] ?? 0;
      const sku = `TZ-${product.id.toUpperCase()}-${color.slug.toUpperCase()}-${size}`;
      lines.push(
        `insert into public.product_variants (product_id, color_name, color_slug, color_hex, size, stock, sku) select id, ${q(
          color.name,
        )}, ${q(color.slug)}, ${q(color.hex)}, ${q(size)}, ${stock}, ${q(
          sku,
        )} from public.products where slug = ${q(product.slug)} on conflict (product_id, color_slug, size) do update set stock = excluded.stock, color_name = excluded.color_name, color_hex = excluded.color_hex, sku = excluded.sku;`,
      );
    }
  }
}
lines.push("");

lines.push("-- Productos por colección");
for (const product of products) {
  for (const [index, collection] of product.collections.entries()) {
    lines.push(
      `insert into public.product_collections (product_id, collection_id, position) select p.id, c.id, ${index} from public.products p, public.collections c where p.slug = ${q(
        product.slug,
      )} and c.slug = ${q(collection)} on conflict do nothing;`,
    );
  }
}
lines.push("");

lines.push("-- Reseñas demo (reemplazar por reseñas verificadas en producción)");
for (const review of reviews) {
  lines.push(
    `insert into public.reviews (product_id, author, city, rating, body, verified, published, created_at) values (${review.product ? `(select id from public.products where slug = ${q(review.product)})` : "null"}, ${q(review.author)}, ${q(review.city)}, ${review.rating}, ${q(review.text)}, false, true, ${q(review.date)});`,
  );
}
lines.push("");
lines.push("commit;");
lines.push("");

writeFileSync(join(root, "supabase/seed.sql"), lines.join("\n"), "utf8");
rmSync(tmp, { recursive: true, force: true });

console.log(
  `seed.sql generado: ${categories.length} categorías, ${collections.length} colecciones, ${products.length} productos, ${reviews.length} reseñas, ${stores.length} locales.`,
);
