/**
 * Export estático para GitHub Pages en `https://matt31101.github.io/traza-store/`.
 * Uso: `npm run build:pages` (genera `out/`).
 */
import { spawn } from "node:child_process";
import { join } from "node:path";

const env = {
  ...process.env,
  STATIC_EXPORT: "1",
  NEXT_PUBLIC_BASE_PATH: "/traza-store",
  NEXT_PUBLIC_SITE_URL: "https://matt31101.github.io",
  NEXT_TELEMETRY_DISABLED: "1",
};

const nextBin = join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
const build = spawn(process.execPath, [nextBin, "build"], {
  stdio: "inherit",
  env,
});

build.on("exit", (code) => {
  process.exit(code ?? 1);
});
