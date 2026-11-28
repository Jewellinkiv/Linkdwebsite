import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { build } from "esbuild";

// Keep the complete Vinext server module graph private to the Pages Worker.
// Only dist/client is published as directly addressable static files.
const target = resolve("dist/pages");
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await cp(resolve("dist/client"), target, { recursive: true });
await build({
  entryPoints: [resolve("dist/server/index.js")],
  outfile: resolve(target, "_worker.js"),
  bundle: true,
  format: "esm",
  platform: "neutral",
  target: "es2022",
  external: ["node:*", "cloudflare:*"],
  minify: true,
});
// Vinext emits a Workers redirect; Pages must use deployment/wrangler.json.
await rm(resolve(".wrangler/deploy/config.json"), { force: true });
await writeFile(resolve(target, "_routes.json"), JSON.stringify({
  version: 1,
  include: ["/*"],
  exclude: ["/assets/*", "/favicon.png", "/favicon.svg", "/icon-192.png", "/icon-512.png", "/og.png", "/og-linkd-v2.png", "/robots.txt", "/sitemap.xml", "/llms.txt", "/site.webmanifest"],
}, null, 2) + "\n");
console.log(`Cloudflare Pages artifact: ${target}`);
