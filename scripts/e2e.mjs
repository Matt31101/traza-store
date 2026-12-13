// Prueba end-to-end en un Chromium real (Edge headless) emulando un celular de 390 px.
// Uso: node scripts/e2e.mjs [baseUrl]
//
// Recorre las rutas buscando desborde horizontal, imágenes rotas y errores de
// consola, y después completa una compra: producto → carrito → cupón →
// checkout → pedido → seguimiento → cuenta → panel de administración.

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] ?? "http://localhost:3100";
const EDGE =
  process.env.EDGE_PATH ?? "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9333;
const WIDTH = 390;
const HEIGHT = 844;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const results = [];

function record(name, ok, detail = "") {
  results.push({ name, ok, detail });
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? `  → ${detail}` : ""}`);
}

async function step(name, fn) {
  try {
    const detail = await fn();
    record(name, true, detail ?? "");
  } catch (error) {
    record(name, false, error instanceof Error ? error.message : String(error));
  }
}

// ---------------------------------------------------------------------------

const profile = mkdtempSync(join(tmpdir(), "traza-e2e-"));
const browser = spawn(
  EDGE,
  [
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    "--headless=new",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--disable-gpu",
    `--window-size=${WIDTH},${HEIGHT}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

async function cleanup() {
  try {
    await fetch(`http://127.0.0.1:${PORT}/json/version`).then(() => undefined);
  } catch {
    /* sin efecto */
  }
  browser.kill();
  await sleep(500);
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {
    /* Windows puede retener el perfil un instante */
  }
}

try {
  let ready = false;
  for (let attempt = 0; attempt < 120 && !ready; attempt++) {
    try {
      ready = (await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok;
    } catch {
      await sleep(150);
    }
  }
  if (!ready) throw new Error("Edge headless no respondió en el puerto de depuración.");

  const target = await (
    await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: "PUT" })
  ).json();

  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  let nextId = 0;
  const pending = new Map();
  const handlers = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const waiter = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) waiter.reject(new Error(message.error.message));
      else waiter.resolve(message.result);
      return;
    }
    for (const handler of handlers.get(message.method) ?? []) handler(message.params);
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });
  const on = (method, handler) => {
    if (!handlers.has(method)) handlers.set(method, []);
    handlers.get(method).push(handler);
  };

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");
  await send("Network.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: WIDTH,
    height: HEIGHT,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await send("Emulation.setTouchEmulationEnabled", { enabled: true });

  // Helpers disponibles en la página como `window.__t`.
  await send("Page.addScriptToEvaluateOnNewDocument", {
    source: `
      window.__t = {
        sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
        setValue(id, value) {
          const el = document.getElementById(id);
          if (!el) throw new Error("No existe #" + id);
          const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
          Object.getOwnPropertyDescriptor(proto, "value").set.call(el, value);
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
        },
        button(text) {
          const wanted = text.toLowerCase();
          return [...document.querySelectorAll("button")].find(
            (el) => !el.disabled && el.innerText.replace(/\\s+/g, " ").trim().toLowerCase().includes(wanted),
          );
        },
        click(text) {
          const el = this.button(text);
          if (!el) throw new Error("No hay botón: " + text);
          el.click();
          return true;
        },
        submit(id) {
          const el = document.getElementById(id);
          if (!el) throw new Error("No existe #" + id);
          el.form.requestSubmit();
          return true;
        },
        text() {
          return document.body.innerText.replace(/\\s+/g, " ");
        },
        has(needle) {
          return document.body.innerText.toLowerCase().includes(String(needle).toLowerCase());
        },
      };
    `,
  });

  const pageErrors = [];
  on("Runtime.exceptionThrown", (params) => {
    pageErrors.push(params.exceptionDetails.exception?.description ?? params.exceptionDetails.text);
  });
  on("Log.entryAdded", (params) => {
    if (params.entry.level === "error") pageErrors.push(`${params.entry.text} ${params.entry.url ?? ""}`.trim());
  });
  on("Network.responseReceived", (params) => {
    if (params.response.status >= 400) pageErrors.push(`HTTP ${params.response.status} ${params.response.url}`);
  });
  on("Network.loadingFailed", (params) => {
    if (!params.canceled) pageErrors.push(`Fallo de red ${params.errorText}`);
  });

  async function evaluate(expression) {
    const response = await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (response.exceptionDetails) {
      throw new Error(response.exceptionDetails.exception?.description ?? "Error al evaluar en la página");
    }
    return response.result.value;
  }

  async function goto(path) {
    const loaded = new Promise((resolve) => {
      const handler = () => {
        const list = handlers.get("Page.loadEventFired") ?? [];
        handlers.set(
          "Page.loadEventFired",
          list.filter((item) => item !== handler),
        );
        resolve();
      };
      on("Page.loadEventFired", handler);
    });
    pageErrors.length = 0;
    await send("Page.navigate", { url: BASE + path });
    await Promise.race([loaded, sleep(15000)]);
    await sleep(450);
  }

  async function waitFor(expression, label, timeout = 8000) {
    const started = Date.now();
    while (Date.now() - started < timeout) {
      if (await evaluate(`Boolean(${expression})`)) return;
      await sleep(100);
    }
    throw new Error(`Tiempo de espera agotado: ${label}`);
  }

  // ---------------------------- Auditoría de rutas ----------------------------

  const AUDIT = `(() => {
    const vw = window.innerWidth;
    const docW = document.documentElement.scrollWidth;
    const clipsX = (el) => /(auto|scroll|hidden)/.test(getComputedStyle(el).overflowX);
    const offenders = [];
    if (docW > vw + 1) {
      for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0 || r.right <= vw + 1) continue;
        let parent = el.parentElement;
        let clipped = false;
        while (parent && parent !== document.body) {
          if (clipsX(parent)) { clipped = true; break; }
          parent = parent.parentElement;
        }
        if (!clipped) {
          const cls = String(el.className?.baseVal ?? el.className ?? "").split(" ").slice(0, 4).join(".");
          offenders.push(el.tagName.toLowerCase() + (cls ? "." + cls : "") + " hasta " + Math.round(r.right) + "px");
        }
        if (offenders.length >= 4) break;
      }
    }
    const images = [...document.images];
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && style.visibility !== "hidden" && style.display !== "none";
    };
    const small = [...document.querySelectorAll("button, a[href], input, select, textarea, [role=button]")]
      .filter((el) => visible(el) && !el.closest(".sr-only"))
      .filter((el) => !(el.tagName === "A" && getComputedStyle(el).display === "inline"))
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width < 24 || r.height < 24;
      })
      .map((el) => (el.getAttribute("aria-label") || el.innerText || el.tagName).replace(/\\s+/g, " ").trim().slice(0, 28) + " " + Math.round(el.getBoundingClientRect().width) + "x" + Math.round(el.getBoundingClientRect().height));
    return {
      vw,
      docW,
      offenders,
      h1: [...document.querySelectorAll("h1")].map((h) => h.innerText.replace(/\\s+/g, " ").trim()),
      broken: images.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc.split("/").slice(-2).join("/")),
      noAlt: images.filter((i) => !i.hasAttribute("alt")).length,
      small: small.slice(0, 14),
      smallCount: small.length,
      images: images.length,
    };
  })()`;

  const routes = [
    "/",
    "/tienda",
    "/tienda?talle=M&color=negro&orden=precio-asc",
    "/categoria/remeras",
    "/categoria/denim",
    "/categoria/adolescentes",
    "/coleccion/nuevo-ingreso",
    "/colecciones",
    "/buscar?q=remera",
    "/producto/remera-over-bruma",
    "/producto/jean-baggy-663",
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
    "/admin/productos",
    "/admin/pedidos",
    "/pedido?id=TZ-9K2A1",
    "/no-existe-404",
  ];

  console.log(`\nAuditoría a ${WIDTH} px\n`);
  for (const route of routes) {
    await step(`ruta ${route}`, async () => {
      await goto(route);
      const data = await evaluate(AUDIT);
      const problems = [];
      if (data.docW > data.vw + 1) problems.push(`desborde horizontal (${data.docW}px > ${data.vw}px): ${data.offenders.join(" | ")}`);
      if (data.broken.length) problems.push(`imágenes rotas: ${data.broken.join(", ")}`);
      if (data.noAlt) problems.push(`${data.noAlt} imagen(es) sin alt`);
      const errors = pageErrors.filter((message) => !/404/.test(message) || !route.includes("404"));
      if (errors.length) problems.push(`consola: ${[...new Set(errors)].slice(0, 3).join(" | ")}`);
      if (route !== "/checkout" && route !== "/carrito" && data.h1.length !== 1) {
        problems.push(`h1 = ${JSON.stringify(data.h1)}`);
      }
      const notes = [];
      if (data.smallCount) notes.push(`${data.smallCount} controles <24px: ${data.small.join("; ")}`);
      if (problems.length) throw new Error(problems.join(" · "));
      return [`h1 "${data.h1[0] ?? "-"}"`, `${data.images} imgs`, ...notes].filter(Boolean).join(" · ");
    });
  }

  // ------------------------------- Menú móvil --------------------------------

  await step("menú móvil abre, navega y cierra", async () => {
    await goto("/");
    await evaluate(`document.querySelector('[aria-label="Abrir menú"]').click()`);
    await waitFor(`document.querySelector('[role="dialog"][aria-label="Menú"]')`, "panel de menú");
    const links = await evaluate(
      `document.querySelectorAll('[role="dialog"][aria-label="Menú"] nav a').length`,
    );
    await evaluate(`document.querySelector('[aria-label="Cerrar menú"]').click()`);
    await waitFor(`!document.querySelector('[role="dialog"][aria-label="Menú"]')`, "cierre del menú");
    return `${links} enlaces`;
  });

  // ------------------------------ Filtros PLP -------------------------------

  await step("filtros de la tienda actualizan el listado y la URL", async () => {
    await goto("/tienda");
    const before = await evaluate(`document.querySelector("header p.uppercase")?.innerText ?? ""`);
    await evaluate(`__t.click("filtros")`);
    await waitFor(`document.querySelector('[role="dialog"][aria-label="Filtros"]')`, "drawer de filtros");
    await evaluate(
      `[...document.querySelectorAll('[role="dialog"][aria-label="Filtros"] button[aria-pressed]')].find((b) => b.innerText.trim() === "M").click()`,
    );
    await sleep(400);
    await evaluate(`document.querySelector('[role="dialog"][aria-label="Filtros"] .btn-primary').click()`);
    await sleep(300);
    const after = await evaluate(`document.querySelector("header p.uppercase")?.innerText ?? ""`);
    const url = await evaluate(`location.search`);
    if (!url.includes("talle=M")) throw new Error(`la URL no se actualizó: ${url}`);
    if (before === after) throw new Error(`el contador no cambió: "${before}"`);
    return `${before.trim()} → ${after.trim()} · ${url}`;
  });

  // --------------------------- Producto y carrito ---------------------------

  let orderId = "";
  let orderTotal = "";

  await step("agregar al carrito desde la ficha de producto", async () => {
    await goto("/producto/remera-over-bruma");
    await evaluate(
      `[...document.querySelectorAll("button[aria-pressed]")].find((b) => b.innerText.trim() === "M").click()`,
    );
    await sleep(150);
    await evaluate(`__t.click("agregar al carrito")`);
    await waitFor(`document.querySelector('[role="dialog"][aria-label="Carrito de compras"]')`, "drawer del carrito");
    const label = await evaluate(
      `document.querySelector('[aria-label^="Abrir carrito"]').getAttribute("aria-label")`,
    );
    const drawer = await evaluate(
      `document.querySelector('[role="dialog"][aria-label="Carrito de compras"]').innerText.replace(/\\s+/g, " ")`,
    );
    if (!/1 producto/.test(label)) throw new Error(`contador del carrito: ${label}`);
    if (!drawer.toLowerCase().includes("remera over bruma")) throw new Error("el drawer no muestra el producto");
    await evaluate(
      `[...document.querySelectorAll('[aria-label="Cerrar carrito"]')].at(-1).click()`,
    );
    return label;
  });

  await step("el carrito lista el producto y acepta el cupón TRAZA10", async () => {
    await goto("/carrito");
    await waitFor(`__t.has("Tu selección")`, "carrito hidratado");
    const body = await evaluate(`__t.text()`);
    if (!body.includes("Negro · Talle M")) throw new Error("no muestra color y talle");
    if (!body.includes("$ 53.400")) throw new Error("no muestra el precio unitario");
    await evaluate(`__t.setValue("coupon", "traza10"); __t.submit("coupon")`);
    await waitFor(`__t.has("queda cargado para el checkout")`, "aviso del cupón");
    return "cupón aplicado";
  });

  // ------------------------------- Checkout --------------------------------

  await step("checkout valida los datos obligatorios", async () => {
    await goto("/checkout");
    await waitFor(`__t.has("Completá tu compra")`, "checkout hidratado");
    await evaluate(`__t.click("continuar al envío")`);
    await waitFor(`document.querySelector('[role="alert"]')`, "mensaje de validación");
    const alert = await evaluate(`document.querySelector('[role="alert"]').innerText`);
    if (!alert.includes("email")) throw new Error(`aviso inesperado: ${alert}`);
    return alert;
  });

  await step("checkout paso 1 y 2 con envío a domicilio", async () => {
    await evaluate(`
      __t.setValue("email", "ana.perez@example.com");
      __t.setValue("firstName", "Ana");
      __t.setValue("lastName", "Pérez");
      __t.setValue("phone", "223 555-0199");
      __t.setValue("dni", "30123456");
    `);
    await sleep(150);
    await evaluate(`__t.click("continuar al envío")`);
    await waitFor(`__t.has("Cómo lo recibís")`, "paso 2");
    await evaluate(`
      __t.setValue("postalCode", "7600");
      __t.setValue("address", "Av. Colón 1234");
      __t.setValue("city", "Mar del Plata");
    `);
    await sleep(150);
    const eta = await evaluate(`[...document.querySelectorAll("section p")].map((p) => p.innerText).find((t) => t.includes("Mar del Plata") && t.includes("h")) ?? ""`);
    await evaluate(`__t.click("continuar al pago")`);
    await waitFor(`__t.has("Cómo pagás")`, "paso 3");
    return eta;
  });

  await step("resumen con transferencia (20%) + cupón (10%) y envío", async () => {
    const notice = await evaluate(
      `__t.has("Cupón TRAZA10 aplicado")`,
    );
    const rows = await evaluate(
      `[...document.querySelectorAll('aside[aria-label="Resumen del pedido"] .space-y-2 > div')].map((d) => d.innerText.replace(/\\s+/g, " "))`,
    );
    const total = await evaluate(
      `document.querySelector('aside[aria-label="Resumen del pedido"] .text-3xl').innerText`,
    );
    const numbers = (label) => {
      const row = rows.find((text) => text.startsWith(label));
      // El rótulo puede traer el código de cupón ("TRAZA10"): el importe es el último número.
      return row ? Number((row.match(/\d[\d. ]*\d|\d/g) ?? []).at(-1).replace(/\D/g, "")) : null;
    };
    const subtotal = numbers("Subtotal");
    const discount = numbers("Descuento");
    const shipping = Number(total.replace(/\D/g, "")) - (subtotal - discount);
    const expected = 53400 - 16020 + 4900;
    if (!notice) throw new Error("el cupón del carrito no llegó al checkout");
    if (subtotal !== 53400 || discount !== 16020) {
      throw new Error(`subtotal ${subtotal}, descuento ${discount}`);
    }
    if (Number(total.replace(/\D/g, "")) !== expected) {
      throw new Error(`total ${total}, esperado ${expected}`);
    }
    orderTotal = total;
    return `subtotal ${subtotal} · descuento ${discount} · envío ${shipping} · total ${total}`;
  });

  await step("cambiar a Mercado Pago quita el 20% de transferencia", async () => {
    await evaluate(`document.querySelectorAll('input[name="payment"]')[1].click()`);
    await sleep(250);
    const total = await evaluate(
      `document.querySelector('aside[aria-label="Resumen del pedido"] .text-3xl').innerText`,
    );
    const expected = 53400 - 5340 + 4900;
    if (Number(total.replace(/\D/g, "")) !== expected) throw new Error(`total ${total}, esperado ${expected}`);
    await evaluate(`document.querySelectorAll('input[name="payment"]')[0].click()`);
    await sleep(250);
    return total;
  });

  await step("confirmar pedido y llegar a la página de confirmación", async () => {
    await evaluate(`__t.click("confirmar pedido")`);
    await waitFor(`location.pathname.includes("/pedido") && location.search.includes("id=TZ-")`, "redirección al pedido");
    await waitFor(`/TZ-[A-Z0-9]+/.test(document.querySelector("h1")?.innerText ?? "")`, "número de pedido", 8000);
    orderId = await evaluate(`document.querySelector("h1").innerText.trim()`);
    const body = await evaluate(`__t.text()`);
    const problems = [];
    if (!body.includes("TRAZA.INDUMENTARIA")) problems.push("falta el alias de transferencia");
    if (!body.includes("0000003100012345678901")) problems.push("falta el CBU");
    if (!body.includes("Ana")) problems.push("falta el nombre del cliente");
    if (body.toLowerCase().includes("pedido de demostración")) problems.push("el pedido propio aparece como demo");
    if (!body.includes(orderTotal)) problems.push(`falta el total ${orderTotal}`);
    if (problems.length) throw new Error(problems.join(" · "));
    return orderId;
  });

  // ------------------------ Post-compra y seguimiento -----------------------

  await step("el carrito queda vacío después de comprar", async () => {
    await goto("/carrito");
    await waitFor(`__t.has("Todavía está vacío") || __t.has("Tu selección")`, "carrito");
    const label = await evaluate(`document.querySelector('[aria-label^="Abrir carrito"]').getAttribute("aria-label")`);
    if (!label.includes("0 productos")) throw new Error(label);
    return label;
  });

  await step("seguimiento encuentra el pedido por su número", async () => {
    if (!orderId) throw new Error("no hay pedido creado en esta ejecución");
    await goto("/seguimiento");
    await evaluate(`__t.setValue("order-code", "${orderId}"); __t.submit("order-code")`);
    await waitFor(`location.pathname.includes("/pedido") && location.search.includes("${orderId}")`, "resultado del seguimiento");
    await waitFor(`(document.querySelector("h1")?.innerText ?? "").includes("${orderId}")`, "pedido en pantalla");
    return orderId;
  });

  await step("cuenta demo registra, muestra el pedido y cierra sesión", async () => {
    await goto("/cuenta");
    await waitFor(`document.getElementById("acc-email")`, "formulario de cuenta");
    await evaluate(`[...document.querySelectorAll("button")].find((b) => b.innerText.includes("Creá una")).click()`);
    await waitFor(`document.getElementById("acc-name")`, "modo registro");
    await evaluate(`
      __t.setValue("acc-name", "Ana Pérez");
      __t.setValue("acc-email", "ana.perez@example.com");
      document.getElementById("acc-email").form.requestSubmit();
    `);
    await waitFor(`(document.querySelector("h1")?.innerText ?? "").toLowerCase().startsWith("hola, ana")`, "sesión iniciada");
    const body = await evaluate(`__t.text()`);
    if (!orderId) throw new Error("no hay pedido creado en esta ejecución");
    if (!body.includes(orderId)) throw new Error("el historial no incluye el pedido");    await evaluate(`__t.click("cerrar sesión")`);
    await waitFor(`document.getElementById("acc-email")`, "formulario tras salir");
    return "historial correcto";
  });

  await step("el panel de administración lista el pedido nuevo", async () => {
    if (!orderId) throw new Error("no hay pedido creado en esta ejecución");
    await goto("/admin/pedidos");
    await waitFor(`__t.has("${orderId}")`, "pedido en el panel", 8000);
    const row = await evaluate(
      `[...document.querySelectorAll("tbody tr")].find((tr) => tr.innerText.includes("${orderId}")).innerText.replace(/\\s+/g, " ")`,
    );
    if (!row.includes("Pérez") || !row.includes("Transferencia")) throw new Error(row);
    return row.slice(0, 110);
  });

  // ------------------------------- Formularios -------------------------------

  await step("newsletter confirma la suscripción", async () => {
    await goto("/");
    await evaluate(`__t.setValue("newsletter-email", "ana.perez@example.com"); __t.submit("newsletter-email")`);
    await waitFor(`__t.has("Ya estás en la lista")`, "confirmación de newsletter");
    return "suscrito";
  });

  await step("contacto envía el formulario y rechaza datos inválidos", async () => {
    await goto("/contacto");
    await waitFor(`document.getElementById("contact-message")`, "formulario de contacto");
    await evaluate(`__t.setValue("contact-message", "Hola"); __t.submit("contact-message")`);
    await waitFor(`document.querySelector('[role="alert"]')`, "aviso de validación");
    const alert = await evaluate(`document.querySelector('[role="alert"]').innerText`);
    if (!alert.includes("Revisá")) throw new Error(alert);
    await evaluate(`
      __t.setValue("contact-name", "Ana Pérez");
      __t.setValue("contact-email", "ana.perez@example.com");
      __t.setValue("contact-message", "¿Tienen el jean baggy en talle 42 para retiro en Güemes?");
      __t.submit("contact-message");
    `);
    await waitFor(`__t.has("Mensaje enviado")`, "confirmación de contacto");
    return "validación y envío correctos";
  });

  await step("búsqueda muestra resultados", async () => {
    await goto("/buscar?q=jean");
    await waitFor(`/\\d+ (resultado|productos)/i.test(document.body.innerText)`, "resultados de búsqueda", 8000);
    const count = await evaluate(`[...document.querySelectorAll("a[href*='/producto/']")].length`);
    if (count === 0) throw new Error("sin productos en el resultado");
    return `${count} productos`;
  });
} finally {
  await cleanup();
}

const failed = results.filter((result) => !result.ok);
console.log(`\n${results.length - failed.length}/${results.length} comprobaciones correctas.`);
process.exit(failed.length ? 1 : 0);
