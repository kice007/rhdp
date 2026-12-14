import { createRequire } from "module";
const require = createRequire("C:/Users/chris/Downloads/Projects/Pigier/react_preview/package.json");
const puppeteer = require("puppeteer-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:5192/", { waitUntil: "networkidle0" });
const h = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y <= h; y += 300) { await page.evaluate((y) => scrollTo(0, y), y); await sleep(50); }
await sleep(2000);
await page.addStyleTag({ content: ".header{display:none!important}" });
const box = (s) => page.$eval(s, (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y + scrollY, width: r.width, height: r.height }; });
await page.hover(".footer__join .btn"); await sleep(700);
await page.screenshot({ path: "shots/footer_h1.png", clip: await box(".footer__join") });
await page.hover('.footer__cols nav a'); await sleep(400);
await page.screenshot({ path: "shots/footer_h2.png", clip: await box(".footer__cols") });
await browser.close();
