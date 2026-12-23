#!/usr/bin/env node
/**
 * Redraw the default share card (public/images/og-card.png) with the current
 * portfolio totals from lib/stats.ts.
 *
 *   node scripts/make-og-card.mjs
 *
 * scripts/og-card-base.png is the card with the two changing numbers blank
 * (ad spend managed, ad accounts). This writes them back in the card's own
 * style: Arial Bold 45px, #0F172A. "8.2x best ROAS" is part of the base.
 * Run it whenever lib/stats.ts changes (the monthly numbers sync does).
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const { stats } = await import(path.join(root, "lib/stats.ts"));

const spend = `${stats.spendUsd}+`; // e.g. "$132K+"
const accounts = stats.accounts; // e.g. "105"
if (!/^\$\d+K\+$/.test(spend) || !/^\d+$/.test(accounts)) {
  throw new Error(`Unexpected stats format: ${spend}, ${accounts}`);
}

const text = (x, s) =>
  `<text x="${x}" y="471" font-family="Arial" font-weight="700" font-size="45" fill="#0F172A">${s}</text>`;
const overlay = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${text(66, spend.replace("$", "&#36;"))}${text(315, accounts)}</svg>`
);

const out = path.join(root, "public/images/og-card.png");
await sharp(path.join(root, "scripts/og-card-base.png"))
  .composite([{ input: overlay, top: 0, left: 0 }])
  .png({ compressionLevel: 9 })
  .toFile(out);
console.log(`og-card.png: ${spend} ad spend managed, ${accounts} ad accounts`);
