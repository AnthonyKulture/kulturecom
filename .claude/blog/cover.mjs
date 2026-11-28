// Image de couverture d'un article : partage social (og:image) et image du schéma BlogPosting.
// Recadre une image générée par Magnific en 1200 × 630 (JPEG) dans public/blog/<slug-fr>.jpg.
//
// Usage : node .claude/blog/cover.mjs <slug-fr> <image source .png|.jpg|.jpeg|.webp>
// Sortie : la ligne `COVER public/blog/<slug-fr>.jpg 1200x630 <poids> ko`, exit 0.
// Les deux .mdx (FR et EN) pointent ensuite vers la même image : `cover: /blog/<slug-fr>.jpg`.

import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const [slug, src] = process.argv.slice(2);
if (!slug || !src) {
  console.error("Usage : node .claude/blog/cover.mjs <slug-fr> <image source>");
  process.exit(1);
}
if (!/^[a-z0-9-]+$/.test(slug)) {
  console.error(`Slug invalide : ${slug}`);
  process.exit(1);
}
const input = resolve(src);
if (!existsSync(input)) {
  console.error(`Image introuvable : ${input}`);
  process.exit(1);
}
const mime = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp" }[
  extname(input).toLowerCase()
];
if (!mime) {
  console.error(`Format non pris en charge : ${extname(input)}`);
  process.exit(1);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = join(root, "public", "blog");
mkdirSync(outDir, { recursive: true });
const out = join(outDir, `${slug}.jpg`);

const dataUrl = `data:${mime};base64,${readFileSync(input).toString("base64")}`;
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(
    `<html><body style="margin:0;background:#fff"><img id="i" src="${dataUrl}" ` +
      `style="display:block;width:1200px;height:630px;object-fit:cover;object-position:center"></body></html>`,
  );
  const width = await page.evaluate(async () => {
    const img = document.getElementById("i");
    await img.decode();
    return img.naturalWidth;
  });
  if (!width) throw new Error("image illisible");
  await page.screenshot({ path: out, type: "jpeg", quality: 85, clip: { x: 0, y: 0, width: 1200, height: 630 } });
} finally {
  await browser.close();
}

const kb = Math.round(statSync(out).size / 1024);
console.log(`COVER public/blog/${slug}.jpg 1200x630 ${kb} ko`);
