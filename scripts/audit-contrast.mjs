// Auditoría de contraste y carga real en Chromium (Edge headless).
// Uso: node scripts/audit-contrast.mjs [baseUrl]
// Revisa textos visibles contra su fondo efectivo y reporta fallas AA.

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE = process.argv[2] ?? "http://localhost:3100";
const EDGE =
  process.env.EDGE_PATH ?? "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9444;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const routes = ["/", "/tienda", "/producto/remera-over-bruma", "/colecciones", "/nosotros", "/cuenta", "/ayuda", "/guia-de-talles", "/locales"];
const widths = [390, 1440];

const profile = mkdtempSync(join(tmpdir(), "traza-audit-"));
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
    "about:blank",
  ],
  { stdio: "ignore" },
);

async function cleanup() {
  try {
    browser.kill();
  } catch {
    /* sin efecto */
  }
  await sleep(400);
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
  if (!ready) throw new Error("Edge headless no respondió.");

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
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (!message.id) return;
    const waiter = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) waiter.reject(new Error(message.error.message));
    else waiter.resolve(message.result);
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params }));
    });

  await send("Page.enable");
  await send("Runtime.enable");

  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (exceptionDetails) throw new Error(exceptionDetails.text ?? "Error en página");
    return result.value;
  };

  const audit = `(() => {
    const parse = (value) => {
      if (value.startsWith("oklab")) {
        const nums = value.match(/-?[\\d.]+/g).map(Number);
        const [L, a, b] = nums;
        const alpha = value.includes("/") ? nums[3] : 1;
        const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
        const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
        const s_ = L - 0.0894841775 * a - 1.291485548 * b;
        const l = l_ ** 3;
        const m = m_ ** 3;
        const s = s_ ** 3;
        const lin = [
          4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
          -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
          -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
        ];
        const rgb = lin.map((c) => {
          const v = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
          return Math.max(0, Math.min(255, v * 255));
        });
        return [...rgb, alpha];
      }
      if (value.startsWith("color(")) {
        const nums = value.match(/[\\d.]+/g).map(Number);
        return [nums[0] * 255, nums[1] * 255, nums[2] * 255, nums[3] ?? 1];
      }
      if (value.startsWith("rgb")) {
        const nums = value.match(/[\\d.]+/g).map(Number);
        return [nums[0], nums[1], nums[2], nums[3] ?? 1];
      }
      if (value.startsWith("#")) {
        const hex = value.slice(1);
        if (hex.length === 3) {
          return [parseInt(hex[0] + hex[0], 16), parseInt(hex[1] + hex[1], 16), parseInt(hex[2] + hex[2], 16), 1];
        }
        return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16), 1];
      }
      return null;
    };
    const over = (fg, bg) => {
      const a = fg[3];
      return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1];
    };
    const lum = ([r, g, b]) => {
      const f = (c) => {
        c /= 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const ratio = (a, b) => {
      const la = lum(a), lb = lum(b);
      return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
    };
    const hasMedia = (el) => {
      let node = el;
      while (node && node !== document.documentElement) {
        const style = getComputedStyle(node);
        if (style.backgroundImage !== "none") return true;
        if (node.tagName === "IMG" || node.tagName === "VIDEO") return true;
        node = node.parentElement;
      }
      return false;
    };
    const backgroundOf = (el) => {
      let node = el;
      let acc = [10, 12, 11, 1];
      const stack = [];
      while (node && node !== document.documentElement) {
        const bg = parse(getComputedStyle(node).backgroundColor);
        if (!bg) break;
        if (bg[3] > 0) stack.push(bg);
        if (bg[3] === 1) break;
        node = node.parentElement;
      }
      if (stack.length === 0) return [10, 12, 11];
      acc = stack[stack.length - 1];
      for (let i = stack.length - 2; i >= 0; i--) acc = over(stack[i], acc);
      return acc;
    };
    const failures = [];
    const all = [];
    for (const el of document.querySelectorAll("body *")) {
      if (el.closest("script,style,noscript,svg")) continue;
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
      if (!own) continue;
      const style = getComputedStyle(el);
      if (style.visibility === "hidden" || style.display === "none" || Number(style.opacity) < 0.15) continue;
      // WCAG 1.4.3 exime a los controles inactivos.
      if (el.matches(":disabled") || el.closest("[aria-disabled='true']")) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) continue;
      if (hasMedia(el)) continue;
      const size = parseFloat(style.fontSize);
      const weight = Number(style.fontWeight) || 400;
      const large = size >= 24 || (size >= 18.66 && weight >= 700);
      const threshold = large ? 3 : 4.5;
      const fg = parse(style.color);
      if (!fg || fg[3] === 0) continue;
      const bg = backgroundOf(el);
      const effective = over(fg, bg);
      const value = ratio(effective, bg);
      all.push({ text: el.textContent.replace(/\\s+/g, " ").trim().slice(0, 40), ratio: Math.round(value * 100) / 100, size: Math.round(size) });
      if (value < threshold) {
        failures.push({
          text: el.textContent.replace(/\\s+/g, " ").trim().slice(0, 60),
          tag: el.tagName.toLowerCase(),
          cls: String(el.className).slice(0, 90),
          size: Math.round(size * 10) / 10,
          ratio: Math.round(value * 100) / 100,
          need: threshold,
        });
      }
    }
    const broken = [...document.images].filter((img) => img.complete && img.naturalWidth === 0).length;
    const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    return { failures, broken, overflow, fonts: document.fonts.status, h1Font: getComputedStyle(document.querySelector("h1")).fontFamily, worst: all.sort((a, b) => a.ratio - b.ratio).slice(0, 6) };
  })()`;

  let total = 0;
  for (const width of widths) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 600,
    });
    for (const route of routes) {
      await send("Page.navigate", { url: BASE + route });
      await sleep(1400);
      const data = await evaluate(audit);
      const label = `${width}px ${route}`;
      const issues = data.failures.filter((f) => f.ratio < f.need);
      total += issues.length;
      const status = issues.length === 0 && data.broken === 0 && data.overflow <= 1 ? "✓" : "✗";
      console.log(
        `${status} ${label} → contraste ${issues.length} · imgs rotas ${data.broken} · overflow ${data.overflow} · ${data.fonts}`,
      );
      if (process.env.AUDIT_VERBOSE) {
        console.log(`    h1: ${data.h1Font}`);
        for (const item of data.worst) console.log(`    min ${item.ratio}:1 ${item.size}px "${item.text}"`);
      }
      for (const issue of issues.slice(0, 6)) {
        console.log(
          `    ${issue.ratio}:1 (min ${issue.need}) ${issue.size}px ${issue.tag} "${issue.text}" .${issue.cls}`,
        );
      }
    }
  }
  console.log(`\nTotal de textos bajo AA: ${total}`);
} finally {
  await cleanup();
}
