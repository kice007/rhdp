// Usage : node scripts/shot.mjs <nom> <selecteur|top> [largeur] [attente_ms] [hauteur]
// Fait défiler la page comme un lecteur jusqu'à la section, attend la fin des animations,
// puis capture la section entière (en-tête masqué pour ne pas la recouvrir).
import { createRequire } from "module";
const require = createRequire("C:/Users/chris/Downloads/Projects/Pigier/react_preview/package.json");
const puppeteer = require("puppeteer-core");
const [name = "page", sel = "top", width = "1440", wait = "2600", vh = "900"] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: +width, height: +vh, deviceScaleFactor: 1 });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto("http://localhost:5192/", { waitUntil: "networkidle0" });
const out = `shots/${name}.png`;
if (sel === "top") {
  await new Promise((r) => setTimeout(r, +wait));
  await page.screenshot({ path: out });
} else {
  const box = await page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { y: r.top + scrollY, h: r.height }; }, sel);
  for (let y = 0; y <= box.y + box.h; y += 250) { await page.evaluate((y) => window.scrollTo(0, y), y); await new Promise((r) => setTimeout(r, 60)); }
  await page.evaluate((y) => window.scrollTo(0, y), box.y);
  await page.addStyleTag({ content: ".header{display:none!important}" });
  await new Promise((r) => setTimeout(r, +wait));
  await page.setViewport({ width: +width, height: Math.ceil(box.h), deviceScaleFactor: 1 });
  // l'ouverture fait 100svh : elle change de hauteur avec la fenêtre, on remesure
  const y2 = await page.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, sel);
  await page.evaluate((y) => window.scrollTo(0, y), y2);
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: out });
}
console.log(out, errors.length ? "ERREURS: " + errors.join(" | ") : "sans erreur");
await browser.close();
