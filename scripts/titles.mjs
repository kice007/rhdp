// Relève les lignes de chaque titre de section, pour les comparer à la maquette
import { createRequire } from "module";
const require = createRequire("C:/Users/chris/Downloads/Projects/Pigier/react_preview/package.json");
const puppeteer = require("puppeteer-core");
const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:5192/", { waitUntil: "networkidle0" });
const lines = await page.$$eval(".shead__title", (hs) => hs.map((h) => {
  const rows = {};
  h.querySelectorAll(".word").forEach((w) => { const t = Math.round(w.getBoundingClientRect().top); (rows[t] ||= []).push(w.textContent.trim()); });
  return Object.values(rows).map((r) => r.join(" ")).join(" / ");
}));
console.log(lines.join("\n"));
await browser.close();
