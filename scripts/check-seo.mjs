// Revisa metadata básica (title, description, canonical, h1, JSON-LD) de cada ruta.
// Uso: node scripts/check-seo.mjs [baseUrl]
const base = process.argv[2] ?? "http://localhost:3100";
const basePath = new URL(base).pathname.replace(/\/+$/, "");
const canonicalPathFor = (route) => `${basePath}${route.split("?")[0]}`.replace(/\/+$/, "") || "/";

const routes = [
  "/",
  "/tienda",
  "/categoria/remeras",
  "/coleccion/nuevo-ingreso",
  "/colecciones",
  "/producto/remera-over-bruma",
  "/carrito",
  "/checkout",
  "/seguimiento",
  "/cuenta",
  "/locales",
  "/ayuda",
  "/envios",
  "/cambios-y-devoluciones",
  "/guia-de-talles",
  "/faq",
  "/nosotros",
  "/contacto",
  "/legales",
  "/admin",
  "/pagina-que-no-existe",
];

const pick = (html, re) => html.match(re)?.[1] ?? null;
const decode = (value) =>
  value
    ? value
        .replaceAll("&amp;", "&")
        .replaceAll("&quot;", '"')
        .replaceAll("&#x27;", "'")
        .replaceAll("&lt;", "<")
        .replaceAll("&gt;", ">")
    : null;

let issues = 0;
for (const route of routes) {
  const response = await fetch(base + route);
  const html = await response.text();

  const title = decode(pick(html, /<title>([^<]*)<\/title>/));
  const description = decode(pick(html, /<meta name="description" content="([^"]*)"/));
  const canonical = decode(pick(html, /<link rel="canonical" href="([^"]*)"/));
  const robots = decode(pick(html, /<meta name="robots" content="([^"]*)"/));
  const h1s = [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gs)].map((match) =>
    decode(match[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()),
  );
  const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(
    (match) => {
      try {
        const parsed = JSON.parse(match[1]);
        return Array.isArray(parsed) ? parsed.map((item) => item["@type"]) : [parsed["@type"]];
      } catch {
        return ["JSON inválido"];
      }
    },
  );

  const problems = [];
  if (!title) problems.push("sin title");
  if (title && /TRAZA.*\| TRAZA/.test(title)) problems.push("marca duplicada en title");
  if (title && title.length > 65) problems.push(`title largo (${title.length})`);
  if (!description) problems.push("sin description");
  const noindex = robots?.includes("noindex");
  // En páginas noindex la description no se usa para buscar: no se mide su largo.
  if (!noindex && description && (description.length < 70 || description.length > 175)) {
    problems.push(`description fuera de rango (${description.length})`);
  }
  if (!canonical && !noindex) problems.push("sin canonical");
  if (canonical) {
    let pathname = null;
    try {
      pathname = new URL(canonical).pathname.replace(/\/+$/, "") || "/";
    } catch {
      pathname = null;
    }
    if (!canonical.startsWith("https://") || pathname !== canonicalPathFor(route)) {
      problems.push(`canonical raro: ${canonical}`);
    }
  }
  if (response.status === 200 && h1s.length !== 1) problems.push(`h1: ${h1s.length}`);

  issues += problems.length;
  console.log(`${problems.length ? "✗" : "✓"} ${route}`);
  console.log(`    title: ${title}`);
  console.log(`    desc(${description?.length ?? 0}): ${description}`);
  console.log(`    canonical: ${canonical} · robots: ${robots ?? "-"} · h1: ${JSON.stringify(h1s)} · ld: ${ld.join(",") || "-"}`);
  if (problems.length) console.log(`    -> ${problems.join("; ")}`);
}

console.log(`\n${issues} problema(s) de metadata.`);
