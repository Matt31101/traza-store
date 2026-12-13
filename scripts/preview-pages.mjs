/**
 * Sirve el export estático como GitHub Pages: todo vive bajo /traza-store/.
 * Uso: node scripts/preview-pages.mjs [port]
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const PORT = Number(process.argv[2] ?? 3200);
const ROOT = join(process.cwd(), "out");
const BASE = "/traza-store";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

async function file(path) {
  try {
    const info = await stat(path);
    return info.isFile() ? path : null;
  } catch {
    return null;
  }
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  let pathname = decodeURIComponent(url.pathname);

  if (pathname === BASE) {
    response.writeHead(308, { location: `${BASE}/${url.search}` });
    response.end();
    return;
  }
  if (!pathname.startsWith(`${BASE}/`)) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Fuera de /traza-store/");
    return;
  }

  let relative = pathname.slice(BASE.length);
  const hasExtension = extname(relative) !== "";

  if (!hasExtension && !relative.endsWith("/")) {
    response.writeHead(308, { location: `${pathname}/${url.search}` });
    response.end();
    return;
  }

  let target = await file(join(ROOT, normalize(relative)));
  if (!target && relative.endsWith("/")) {
    target = await file(join(ROOT, normalize(relative), "index.html"));
  }

  if (!target) {
    const notFound = await file(join(ROOT, "404.html"));
    const body = notFound ? await readFile(notFound) : Buffer.from("No encontrado");
    response.writeHead(404, { "content-type": "text/html; charset=utf-8" });
    response.end(body);
    return;
  }

  const body = await readFile(target);
  response.writeHead(200, {
    "content-type": TYPES[extname(target).toLowerCase()] ?? "application/octet-stream",
    "cache-control": "no-store",
  });
  response.end(body);
});

server.listen(PORT, () => {
  console.log(`Preview en http://localhost:${PORT}${BASE}/`);
});
