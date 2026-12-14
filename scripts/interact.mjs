import { createRequire } from "module";
const require = createRequire("C:/Users/chris/Downloads/Projects/Pigier/react_preview/package.json");
const puppeteer = require("puppeteer-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://localhost:5192/", { waitUntil: "networkidle0" });
const res = {};
// 1. en-tête : plein après défilement, caché en descendant, revient en remontant
await page.evaluate(() => window.scrollTo(0, 300)); await sleep(400);
res.headerSolid = await page.$eval(".header", (h) => h.className);
await page.evaluate(() => window.scrollTo(0, 2000)); await sleep(400);
res.headerDown = await page.$eval(".header", (h) => h.className);
await page.evaluate(() => window.scrollTo(0, 1700)); await sleep(400);
res.headerUp = await page.$eval(".header", (h) => h.className);
// 2. recherche de comité
await page.$eval("#commune", (el) => el.scrollIntoView({ block: "center" })); await sleep(1500);
await page.click("#commune", { clickCount: 3 }); await page.type("#commune", "Bouaké");
await page.click(".finder__btn"); await sleep(500);
res.search = await page.$eval(".finder__result", (e) => e.textContent);
// 3. chiffres finaux
res.levels = await page.$$eval(".level__v .sr-only", (a) => a.map((e) => e.textContent));
await page.$eval("#bilan", (el) => el.scrollIntoView()); await sleep(2600);
res.figures = await page.$$eval(".figure__value [aria-hidden]", (a) => a.map((e) => e.textContent));
// 4. vidéo
await page.$eval(".video__thumb", (el) => el.scrollIntoView({ block: "center" })); await sleep(1200);
await page.click(".video__thumb"); await sleep(600);
res.modal = await page.$eval(".modal iframe", (f) => f.src);
await page.screenshot({ path: "shots/modal.png" });
await page.keyboard.press("Escape"); await sleep(500);
res.modalClosed = (await page.$(".modal")) === null;
// 5. lettre d'information
await page.type("#email", "test@example.com"); await page.click(".footer__submit"); await sleep(500);
res.newsletter = await page.$eval(".footer__submit", (b) => b.textContent);
// 6. mobile + menu
await page.setViewport({ width: 390, height: 844 });
await page.goto("http://localhost:5192/", { waitUntil: "networkidle0" }); await sleep(2600);
await page.screenshot({ path: "shots/m_hero.png" });
await page.click(".header__burger"); await sleep(500);
await page.screenshot({ path: "shots/m_menu.png" });
res.overflowX = await page.evaluate(() => document.documentElement.scrollWidth);
// 7. animations réduites : rien ne doit rester caché
const p2 = await browser.newPage();
await p2.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await p2.setViewport({ width: 1440, height: 900 });
await p2.goto("http://localhost:5192/", { waitUntil: "networkidle0" });
await p2.$eval("#bilan", (el) => el.scrollIntoView()); await sleep(1500);
res.reducedFigures = await p2.$$eval(".figure__value [aria-hidden]", (a) => a.map((e) => e.textContent));
console.log(JSON.stringify(res, null, 1), errors.length ? "ERREURS " + errors.join("|") : "sans erreur JS");
await browser.close();
