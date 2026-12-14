# TRAZA — tienda online de indumentaria urbana

Tienda de ropa urbana mobile-first construida con Next.js 15 (App Router), TypeScript estricto, Tailwind CSS v4 y Supabase. Incluye catálogo, ficha de producto, carrito, checkout de 3 pasos, seguimiento de pedidos, cuenta demo, páginas institucionales y un panel de administración de demostración.

![Portada de TRAZA](docs/screenshots/home.jpg)

> **Demo online:** [matt31101.github.io/traza-store](https://matt31101.github.io/traza-store/). El sitio corre como export estático en GitHub Pages y resuelve las integraciones en el navegador.
>
> **Modo demo.** El proyecto corre sin credenciales: el catálogo vive en `src/lib/data`, el carrito y los pedidos se guardan en `localStorage`, y los pagos, emails y el panel de administración están simulados. Todo lo que hay que reemplazar antes de salir a producción está listado en [Antes de publicar](#antes-de-publicar).

---

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000). Requiere Node 20 o superior (probado con Node 24).

```bash
npm run build   # build de producción
npm start       # servir el build
npm run lint    # ESLint
```

No hace falta ninguna variable de entorno para navegar la demo. Para el detalle, ver [Variables de entorno](#variables-de-entorno).

### GitHub Pages

El sitio publicado es un export estático con `basePath: "/traza-store"`, servido en `https://matt31101.github.io/traza-store/`.

```bash
npm run build:pages     # export estático en out/
npm run preview:pages   # sirve out/ en http://localhost:3200/traza-store/
npm run deploy:pages    # build + push de out/ a la rama gh-pages
```

- `gh-pages` contiene **solo** el build; el código vive en `main`.
- En el export no hay servidor: `/api/*` se resuelve en el navegador desde `src/lib/api-client.ts` y las páginas leen los parámetros con `useSearchParams` (por eso el pedido es `/pedido/?id=TZ-…` y no una ruta dinámica).
- `next/image` usa un loader propio (`src/lib/image-loader.ts`) para anteponer el `basePath` a las imágenes de `public`.
- La imagen social es estática (`public/images/og-traza.png`): en Pages no hay runtime para generarla con `next/og`.
- Limitación de GitHub Pages: `robots.txt` solo se lee en la raíz del dominio, así que en un project page hay que dar de alta el sitemap a mano en Search Console (`https://matt31101.github.io/traza-store/sitemap.xml`).

---

## Stack

| Pieza | Uso |
| --- | --- |
| Next.js 15.5 (App Router) | Rutas, Server Components, metadata, sitemap, OG image |
| TypeScript estricto | Modelos y props tipadas, sin `any` |
| Tailwind CSS v4 | Design tokens en `@theme` + utilidades |
| CSS propio | Componentes `.btn`, `.field`, tipografía display, animaciones |
| Supabase | Postgres + RLS + Storage + Auth (SQL incluido, conexión pendiente) |
| Mercado Pago / GOcuotas | Pagos (integración simulada) |
| Resend | Emails transaccionales (simulado) |
| GitHub Pages | Deploy estático (`npm run deploy:pages`) |
| Vercel | Alternativa con servidor para API routes e integraciones reales |

Sin librerías de UI, sin framer-motion, sin estado global pesado. El carrito usa Context + `localStorage`.

---

## Estructura

```
src/
  app/
    (store)/            Tienda pública (layout con header, footer, carrito)
      page.tsx          Home
      tienda/           PLP completa con filtros
      categoria/[slug]/ PLP por categoría
      coleccion/[slug]/ PLP por colección
      colecciones/      Índice de colecciones
      producto/[slug]/  PDP
      buscar/           Búsqueda
      carrito/          Carrito
      checkout/         Checkout 3 pasos
      pedido/           Detalle y seguimiento del pedido (?id=TZ-…)
      seguimiento/      Buscar pedido por código
      cuenta/           Login/registro demo + historial
      locales, ayuda, envios, cambios-y-devoluciones,
      guia-de-talles, faq, nosotros, contacto, legales
    admin/              Panel demo (dashboard, productos, pedidos)
    api/                checkout, newsletter, contact, shipping (Zod; solo con servidor)
    layout.tsx          Fuentes locales, metadata, analytics
    sitemap.ts robots.ts not-found.tsx
  components/
    site/               Header, footer, carrito, search, newsletter, WhatsApp
    product/            ProductCard, ProductDetail
    catalog/            Filtros y grilla de la PLP
    checkout/           Flujo de compra
    admin/              Vistas del panel
    ui/                 Iconos y helpers
  lib/
    config.ts           Marca, navegación, locales, políticas, cupones
    data/               Productos, categorías, reseñas, pedidos demo
    types.ts format.ts shipping.ts orders.ts cart-context.tsx seo.ts
    api-client.ts       APIs mock en el export estático
    image-loader.ts     basePath para las imágenes de GitHub Pages
supabase/
  migrations/0001_init.sql   Esquema, RLS, triggers, Storage
  seed.sql                   Datos demo (generado)
scripts/
  generate-seed.mjs          Regenera seed.sql desde src/lib/data
  smoke.mjs                  Rutas y API responden bien
  check-seo.mjs              Metadata de cada página
  e2e.mjs                    Compra completa en Edge headless a 390 px
  audit-contrast.mjs         Contraste AA real y desborde a 390/1440 px
  build-pages.mjs            Export estático con basePath
  preview-pages.mjs          Sirve out/ como GitHub Pages
  deploy-pages.mjs           Publica out/ en la rama gh-pages
```

### Verificación automatizada

Con el servidor corriendo (`npm run build && npm start -- -p 3100`):

```bash
npm run test:smoke   # todas las rutas y las API
npm run check:seo    # title, description, canonical, h1 y JSON-LD
npm run test:a11y    # contraste AA, imágenes rotas y desborde
npm run test:e2e     # compra completa en un navegador real a 390 px
```

`test:a11y` recorre home, tienda, ficha de producto, colecciones, nosotros, cuenta, ayuda, guía de talles y locales a 390 y 1440 px. Calcula el contraste efectivo de cada texto contra su fondo real (incluye capas con opacidad y `color-mix`) y falla si no llega a AA; los controles desactivados quedan excluidos según WCAG 1.4.3.

`test:e2e` usa Edge en modo headless (sin dependencias): busca desborde horizontal, imágenes rotas, errores de consola y controles de menos de 24 px en cada ruta, y después hace una compra de principio a fin. Si Edge está en otra ruta, pasala con `EDGE_PATH`.

Para validar el build de Pages:

```bash
npm run build:pages
npm run preview:pages   # en otra terminal
node scripts/smoke.mjs http://localhost:3200/traza-store --static
node scripts/e2e.mjs http://localhost:3200/traza-store
```

---

## Sistema de diseño

Todo se controla desde `src/app/globals.css` y `src/lib/config.ts`.

- **Paleta:** monocroma cálida editorial (misma dirección que CESTLAVIE): tinta `#12100E`, superficie `#1A1713`, papel `#F4EFE7`, papel apagado `#A8A5A0`, arena `#7E7160` y piedra `#4B4741` para acentos sobre papel. Los nombres de token se conservan (`paper` = fondo oscuro, `ink` = texto claro, `rust`/`brass` = acentos ahora en papel/papel apagado) para no reescribir cada componente.
- **Tipografía:** Archivo (400–800) para UI, navegación y titulares en mayúsculas, e Instrument Serif (400, itálica) para títulos de sección y acentos en itálica, vía `next/font/google`. Los archivos locales de Fraunces e Inter Tight en `public/fonts` quedaron sin uso tras el restyle.
- **Layout:** editorial oscuro con mucho aire. El hero de la home es a sangre completa: foto detrás de todo, titular en dos tipografías (`CALCE` en Archivo 800 + `propio.` en serif itálica) centrado en la columna principal, rail de la cápsula con miniaturas a la derecha en desktop y marquee de beneficios al pie con separadores `*`. El resto de las secciones mantiene tarjetas redondeadas (12–28 px), bordes finos `rgba(244,239,231,.14)` y secciones numeradas.
- **Efectos:** superficies glass con `backdrop-filter` en el header sticky, revelado `rise` al hacer scroll, hover con elevación y zoom lento de imagen, marquesina de beneficios y barra fina de progreso de lectura. Todo respeta `prefers-reduced-motion`.
- **Fotografía:** grado común (`saturate(.9) contrast(1.05) brightness(.96)`), recortes 4:5 en producto y categorías, 3:4 en editorial y encuadres con `object-position` por foto. Las fotos de personas son de demostración (ver créditos).
- **Componentes:** `.btn` (primary, secondary, light, dark), `.field`, `.eyebrow`, `.display-hero/xl/lg/sm`, `.surface`, `.glass`, `.img-zoom`, `.reveal`, `.animate-rise`.
- **Mobile-first:** diseñado a 390 px; breakpoints en 640, 768, 1024 y 1280.

### Efectos interactivos (React Bits)

Los componentes animados se descargaron del registro público de [React Bits](https://reactbits.dev) (MIT + Commons Clause) en su variante TypeScript + Tailwind y viven en `src/components/react-bits`:

- **BlurText:** el nombre en la ficha de producto se resuelve desde desenfoque. Se le agregó la prop `as` para poder renderizar `h1` sin romper la semántica. (El hero actual usa entrada CSS `rise`, sin JS.)
- **ShinyText:** brillo neutro que recorre el eyebrow del panel marfil “La forma TRAZA”.
- **CountUp:** las cifras bajo el hero (prendas, locales, días de cambio) cuentan al entrar en pantalla.
- **SpotlightCard:** foco de luz neutro cálido que sigue al puntero sobre las tarjetas de categoría.
- **Magnet:** sin uso tras el restyle del hero; el componente queda en la librería.
- **StarBorder:** sin uso tras el restyle del hero; el componente queda en la librería.
- **Aurora:** luz ambiental WebGL cálida detrás del panel “La forma TRAZA” y del bloque de asesoramiento; en mobile o con movimiento reducido se reemplaza por un degradado CSS equivalente.
- **DotGrid:** grilla de puntos interactiva en la sección de locales, solo en desktop y montada al acercarse al viewport.
- **GlareHover:** reflejo arena que cruza las tarjetas de categoría al pasar el puntero.
- **ScrollExpand:** bloque editorial de la línea adolescentes que se expande a pantalla completa con el scroll; en mobile se muestra como foto fija para no sumar un viewport extra.

Los efectos WebGL se cargan en chunks aparte con `next/dynamic` y se montan recién cuando el bloque entra en pantalla (o nunca en mobile). Eso mantiene el JS inicial liviano: la home queda en ~181 kB de First Load JS. Requieren `motion` (`npm install` ya lo resuelve). Todos respetan `prefers-reduced-motion` y están limitados a interacciones de puntero o a la primera entrada en viewport para no comprometer el rendimiento móvil.

Para cambiar la marca alcanza con editar `site` y `commerce` en `src/lib/config.ts` (nombre, URL, WhatsApp, email, alias/CBU, envío gratis, descuento por transferencia).

### Créditos de fotografía demo

La fotografía editorial de personas proviene de [Pexels](https://www.pexels.com/license/) (licencia libre para uso comercial, sin atribución obligatoria) y se incluye solo como referencia de styling:

- `public/images/models/pexels-5493535.jpg`, `pexels-35374302.jpg`, `pexels-41122846.jpg`, `pexels-15968866.jpg`, `pexels-39915457.jpg`, `pexels-17065356.jpg`, `pexels-11844304.jpg` y `pexels-5692478.jpg`.

Las prendas de esas imágenes no corresponden necesariamente al catálogo. Antes de publicar hay que reemplazarlas por campaña propia.

---

## Datos demo

- 16 productos con variantes color/talle y stock, 7 categorías, 6 colecciones, 4 locales, reseñas y 8 pedidos de ejemplo.
- Los precios están en ARS y el 20% OFF por transferencia se calcula en `src/lib/format.ts`.
- Los pedidos que completás se guardan en `localStorage` y aparecen en `/admin/pedidos`.
- Todo dato de demostración se marca como tal en la interfaz: pedidos de ejemplo, panel de administración y reseñas (aviso de "Vista de demostración"). Con `site.isDemo` en `false` esos avisos desaparecen y el SEO vuelve a publicar la calificación de los productos.
- El JSON-LD de producto no incluye `aggregateRating` mientras `site.isDemo` sea `true`, y solo declara envío gratis en productos que superan el monto mínimo.

Cupones de prueba: `TRAZA10` (10%) y `BIENVENIDA` (15%).

---

## Variables de entorno

Copiá `.env.example` a `.env.local`. **Ninguna es obligatoria para la demo.**

| Variable | Uso | Estado |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL canónica, sitemap, OG | Opcional |
| `NEXT_PUBLIC_BASE_PATH` | Prefijo del deploy (GitHub Pages: `/traza-store`) | Solo build estático |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Cliente Supabase | Pendiente de conectar |
| `SUPABASE_SERVICE_ROLE_KEY` | API routes server-side | Pendiente de conectar |
| `MERCADOPAGO_ACCESS_TOKEN` | Preferencias de pago | Simulado |
| `RESEND_API_KEY`, `RESEND_FROM` | Emails de pedido | Simulado |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | Analítica | Opcional; sin IDs no se carga nada |

Si `NEXT_PUBLIC_GA_ID` y `NEXT_PUBLIC_META_PIXEL_ID` están vacíos, `Analytics` no renderiza scripts (sin cookies de terceros).

---

## Base de datos (Supabase)

El esquema está en `supabase/migrations/0001_init.sql`:

- Tablas: `categories`, `collections`, `products`, `product_images`, `product_variants`, `product_collections`, `stores`, `reviews`, `orders`, `order_items`, `newsletter_subscribers`, `contact_messages`, `profiles`.
- RLS activo en todas. Catálogo de lectura pública solo si `published`; escritura únicamente para staff (`app_metadata.role = admin|staff`).
- Los pedidos se pueden crear como invitado, pero solo se leen por dueño o staff. Hay RPC `get_guest_order(id, email)` para consultar un pedido sin cuenta.
- Trigger `handle_new_user` crea el perfil al registrarse.
- Bucket `product-images` público para lectura, escritura solo staff.
- `seed.sql` se genera con datos reales del catálogo demo.

Pasos:

1. Crear el proyecto en Supabase.
2. Ejecutar `0001_init.sql` en el SQL Editor.
3. Ejecutar `seed.sql`.
4. Copiar URL y claves al `.env.local`.

Conectar el cliente y reemplazar `src/lib/data` por consultas es el siguiente paso de producción; los tipos ya reflejan la forma de las tablas.

---

## Flujos implementados

- **Catálogo:** filtros por talle, color, calce, precio y stock; orden; “mi talle” persistente; chips de filtros; drawer móvil; URL sincronizada; estado vacío útil.
- **Producto:** galería, color y talle con stock real del seed, guía de talles, acordeones, productos relacionados, JSON-LD de `Product` con ofertas.
- **Carrito:** drawer + página, cantidades, cupones, progreso de envío gratis, cross-sell, persistencia.
- **Checkout:** 3 pasos con validación (datos → entrega → pago), costo por zona y CP, retiro en 4 locales, 20% por transferencia, resumen y creación de pedido.
- **Post-compra:** página de pedido con timeline, datos de transferencia, seguimiento por código y email.
- **Cuenta demo:** registro/login en `localStorage`, historial de pedidos del navegador.
- **Institucionales:** envíos, cambios, talles con tablas reales, FAQ con JSON-LD, locales con mapas, nosotros, contacto con API Zod, legales con botón de arrepentimiento.
- **Admin demo:** métricas, stock bajo, pedidos con filtros y export CSV, catálogo de solo lectura.

---

## SEO y accesibilidad

- Metadata por página, canonical, Open Graph e imagen social estática (`public/images/og-traza.png`).
- `sitemap.xml` y `robots.txt` (admin, carrito, checkout, cuenta y búsqueda excluidos).
- JSON-LD: `Organization`, `WebSite`, `Product`, `FAQPage`, `Store`.
- HTML semántico, `lang="es-AR"`, skip link, foco visible, labels reales, `aria-*` en menús y filtros, contraste AA.
- Imágenes con `next/image`, `sizes` y `alt` descriptivo; fuentes locales con `display: swap`.
- Sin banners de cookies intrusivos: la analítica solo se carga con IDs configurados.

---

## Antes de publicar

- [ ] Reemplazar datos de marca, WhatsApp, email, CUIT, dirección y alias/CBU en `src/lib/config.ts`.
- [ ] Cargar reseñas y calificaciones reales y recién entonces pasar `site.isDemo` a `false`.
- [ ] Cambiar las fotos demo de `public/images` por fotografía propia con derechos.
- [ ] Conectar Supabase: cliente, consultas del catálogo y creación real de pedidos.
- [ ] Implementar Mercado Pago (preferencia + webhook) y GOcuotas; validar stock en servidor.
- [ ] Enviar emails reales con Resend (confirmación, pago, envío, retiro).
- [ ] Proteger `/admin` con Supabase Auth + rol staff (hoy es una demo sin login).
- [ ] Revisar textos legales con un profesional y completar datos fiscales.
- [ ] Definir política de cookies si se activan GA/Meta.
- [ ] Correr Lighthouse móvil (objetivo ≥95) y probar en dispositivos reales.

---

## Verificación rápida

Estado al último build y al sitio publicado (`https://matt31101.github.io/traza-store/`):

- [x] `npm run build` y `npm run build:pages` sin errores (61 páginas).
- [x] `npm run test:smoke`, `npm run check:seo`, `npm run test:a11y` y `npm run test:e2e` sin fallas sobre el sitio publicado (45/45 e2e, 0 textos bajo AA a 390 y 1440 px, 0 problemas de metadata).
- [x] Efectos de React Bits activos en hero, categorías, cifras y ficha de producto, con respeto por `prefers-reduced-motion`.
- [x] Home, tienda, categoría, producto, carrito, checkout y pedido navegables a 390 px, sin desborde horizontal ni imágenes rotas.
- [x] Filtros de la PLP funcionan con teclado y en móvil; la URL refleja talle, color y orden.
- [x] Agregar al carrito, aplicar cupón, pagar por transferencia y ver el pedido.
- [x] Buscar el pedido en `/seguimiento` con el código generado.
- [x] Formularios de newsletter y contacto devuelven confirmación y rechazan datos inválidos.
- [x] `/sitemap.xml`, `/robots.txt` y `/images/og-traza.png` responden.
- [x] Sin imágenes vacías, sin precios en $0, sin “0% OFF” y sin controles táctiles menores a 24 px.
- [x] Export estático publicado en GitHub Pages con assets, fuentes, imágenes y navegación bajo `/traza-store/`.
- [ ] Lighthouse móvil (objetivo ≥95) y prueba en dispositivos reales: pendiente de correr fuera del entorno de CI.

---

Hecho en Mar del Plata. Si algo no cierra, el código está ordenado para encontrarlo rápido.
