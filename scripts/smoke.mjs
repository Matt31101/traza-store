// Smoke test HTTP contra el build de producción.
// Uso: node scripts/smoke.mjs [baseUrl] [--static]
const flags = process.argv.slice(2).filter((arg) => arg.startsWith("--"));
const args = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const base = args[0] ?? "http://localhost:3100";
const isStatic = flags.includes("--static");

const pages = [
  "/",
  "/tienda",
  "/tienda?talle=M&color=negro&orden=precio-asc",
  "/categoria/remeras",
  "/categoria/denim",
  "/categoria/adolescentes",
  "/coleccion/nuevo-ingreso",
  "/colecciones",
  "/producto/remera-over-bruma",
  "/producto/remera-over-bruma?color=negro&talle=M",
  "/buscar?q=remera",
  "/carrito",
  "/checkout",
  "/pedido?id=TZ-100102",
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
  "/admin/productos",
  "/admin/pedidos",
  "/sitemap.xml",
  "/robots.txt",
  "/images/og-traza.png",
  "/icon.svg",
  "/images/hero-01.jpg",
  "/pagina-que-no-existe",
];

const json = (path, body, method = "POST") =>
  fetch(base + path, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  }).then(async (response) => ({ status: response.status, body: await response.text() }));

const apis = [
  ["POST /api/checkout (válido)", () => json("/api/checkout", {
    id: "TZ-990001",
    email: "test@example.com",
    firstName: "Test",
    lastName: "Usuario",
    payment: "transferencia",
    total: 120000,
    items: [{ variantId: "p-01:negro:M", qty: 1, size: "M" }],
  })],
  ["POST /api/checkout (inválido)", () => json("/api/checkout", { id: "x" })],
  ["POST /api/newsletter (válido)", () => json("/api/newsletter", { email: "test@example.com" })],
  ["POST /api/newsletter (inválido)", () => json("/api/newsletter", { email: "no-es-mail" })],
  ["POST /api/contact (válido)", () => json("/api/contact", {
    name: "Test Usuario",
    email: "test@example.com",
    phone: "",
    topic: "pedido",
    message: "Consulta de prueba con más de diez caracteres.",
  })],
  ["POST /api/contact (inválido)", () => json("/api/contact", { name: "A", email: "malo", message: "" })],
  ["POST /api/shipping (válido)", () => json("/api/shipping", { postalCode: "7600", subtotal: 50000 })],
  ["POST /api/shipping (CP inválido)", () => json("/api/shipping", { postalCode: "abc", subtotal: 50000 })],
];

const results = [];
const expected404 = new Set(["/pagina-que-no-existe"]);
for (const path of pages) {
  const response = await fetch(base + path);
  const text = await response.text();
  const problems = [];
  if (response.status >= 400 && !(expected404.has(path) && response.status === 404)) problems.push(`status ${response.status}`);
  if (/Application error|Internal Server Error/i.test(text)) problems.push("error en HTML");
  if (/src=""|src="\/"/.test(text)) problems.push("imagen vacía");
  results.push({ path, status: response.status, type: response.headers.get("content-type"), bytes: text.length, problems });
}

console.log("PÁGINAS");
for (const row of results) {
  console.log(`${row.problems.length ? "✗" : "✓"} ${String(row.status).padEnd(3)} ${row.path}  (${row.type ?? "-"}, ${row.bytes} bytes)${row.problems.length ? "  -> " + row.problems.join(", ") : ""}`);
}

console.log("\nAPI");
if (isStatic) {
  console.log("— omitido: el export estático resuelve las APIs en el navegador —");
} else {
  for (const [label, run] of apis) {
    const { status, body } = await run();
    console.log(`${status} ${label}  ${body.slice(0, 160)}`);
  }
}
