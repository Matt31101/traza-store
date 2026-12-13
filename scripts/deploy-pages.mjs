/**
 * Publica el export estático en la rama `gh-pages` de GitHub Pages.
 * Uso: npm run deploy:pages [-- --skip-build]
 */
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const repo = process.env.GITHUB_REPO ?? "https://github.com/Matt31101/traza-store.git";
const skipBuild = process.argv.includes("--skip-build");

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    cwd,
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (!skipBuild) run(process.execPath, ["scripts/build-pages.mjs"]);

const out = join(process.cwd(), "out");
const temp = join(process.env.TEMP ?? tmpdir(), "traza-pages-deploy");

rmSync(temp, { recursive: true, force: true });
mkdirSync(temp, { recursive: true });
cpSync(out, temp, { recursive: true });
// Sin este archivo GitHub Pages ignora la carpeta _next.
writeFileSync(join(temp, ".nojekyll"), "");

run("git", ["init", "-b", "gh-pages"], temp);
run("git", ["add", "-A"], temp);
run("git", ["commit", "-m", "Publicar build estático en GitHub Pages"], temp);
run("git", ["remote", "add", "origin", repo], temp);
run("git", ["push", "--force", "origin", "gh-pages"], temp);
try {
  rmSync(temp, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
} catch {
  console.warn(`No se pudo borrar ${temp}; se puede eliminar a mano.`);
}

console.log("Publicado en https://matt31101.github.io/traza-store/");
