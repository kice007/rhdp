import { createRequire } from "module";
const require = createRequire("C:/Users/chris/Downloads/Projects/Pigier/react_preview/package.json");
const puppeteer = require("puppeteer-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:5192/", { waitUntil: "networkidle0" });
const top = await page.$eval(".instances", (e) => e.getBoundingClientRect().top + scrollY);
for (let y = 0; y <= top; y += 250) { await page.evaluate((y) => scrollTo(0, y), y); await sleep(60); }
await page.evaluate((y) => scrollTo(0, y - 300), top); await sleep(2400);
await page.addStyleTag({ content: ".header{display:none!important}" });
const b = await page.$eval(".instances", (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height }; });
await page.screenshot({ path: "shots/inst_rest.png", clip: b });
await page.hover(".instances__title"); await sleep(600);
await page.screenshot({ path: "shots/inst_hover.png", clip: b });
await browser.close();
