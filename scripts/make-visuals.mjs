#!/usr/bin/env node
/**
 * Render blog banners and explanatory diagrams without Canva.
 *
 *   node scripts/make-visuals.mjs                 # every spec in content/visuals/
 *   node scripts/make-visuals.mjs blog-my-post    # only these ids
 *
 * Each content/visuals/<id>.json is rendered by app/visuals/[id] (a dev-only
 * page, using the site's own fonts, colours and platform logos), captured at
 * 2x with headless Chromium, downscaled and saved as public/images/<id>.webp.
 * Spec format: components/visuals/Visual.tsx (types banner, flow, compare,
 * map, checklist, steps). Needs: `npm i -D playwright` and a Chromium from
 * `npx playwright install chromium` (one-time).
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SPEC_DIR = path.join(ROOT, "content", "visuals");
const OUT_DIR = path.join(ROOT, "public", "images");
const PORT = 3123;

const wanted = process.argv.slice(2);
const ids = (wanted.length ? wanted : fs.readdirSync(SPEC_DIR).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)));
for (const id of ids) {
  if (!fs.existsSync(path.join(SPEC_DIR, `${id}.json`))) {
    console.error(`No spec: content/visuals/${id}.json`);
    process.exit(1);
  }
}

const { chromium } = await import("playwright");

const server = spawn("npx", ["next", "dev", "-p", String(PORT)], {
  cwd: ROOT,
  env: { ...process.env, VISUALS: "1" },
  stdio: ["ignore", "pipe", "pipe"],
});
const stop = () => server.kill("SIGTERM");
process.on("exit", stop);

async function waitForServer() {
  for (let i = 0; i < 120; i++) {
    try {
      const r = await fetch(`http://localhost:${PORT}/`);
      if (r.status < 500) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error("dev server did not start");
}

try {
  await waitForServer();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2 });
  for (const id of ids) {
    const spec = JSON.parse(fs.readFileSync(path.join(SPEC_DIR, `${id}.json`), "utf8"));
    const w = spec.width ?? 1200;
    const res = await page.goto(`http://localhost:${PORT}/visuals/${id}`, { waitUntil: "networkidle" });
    if (!res || res.status() !== 200) throw new Error(`${id}: render page returned ${res?.status()}`);
    // hide everything the root layout adds around the visual (popup, buttons)
    await page.addStyleTag({ content: "body > *:not(#visual-root){display:none!important} body{margin:0;background:#fff}" });
    await page.evaluate(() => document.fonts.ready);
    const png = await page.locator("#visual").screenshot({ type: "png" });
    const out = path.join(OUT_DIR, `${id}.webp`);
    await sharp(png).resize({ width: w }).webp({ quality: 84 }).toFile(out);
    const kb = Math.round(fs.statSync(out).size / 1024);
    console.log(`✓ ${path.relative(ROOT, out)} (${kb} KB)`);
  }
  await browser.close();
} finally {
  stop();
}
