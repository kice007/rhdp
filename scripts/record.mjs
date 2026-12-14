// Visite du site en vidéo, image par image, avec une horloge virtuelle (30 i/s, aucune saccade)
// node scripts/record.mjs desktop|mobile [essai]
import { createRequire } from "module";
import { mkdirSync, rmSync } from "fs";
import { execFileSync } from "child_process";
const require = createRequire("C:/Users/chris/Downloads/Projects/Pigier/react_preview/package.json");
const puppeteer = require("puppeteer-core");
const mode = process.argv[2] || "desktop";
const trial = process.argv[3] === "essai";
const FPS = 30, DT = 1000 / FPS;
const FFMPEG = "C:/Users/chris/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe";
const name = `rhdp_${mode}${trial ? "_essai" : ""}`;
const dir = `video/frames_${name}`;
rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });

const view = mode === "mobile"
  ? { width: 432, height: 768, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true }
  : { width: 1440, height: 810, deviceScaleFactor: 4 / 3 };

const browser = await puppeteer.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: "new", args: ["--hide-scrollbars"] });
const page = await browser.newPage();
await page.setViewport(view);

// Horloge virtuelle : requestAnimationFrame, performance.now et les animations du navigateur n'avancent qu'à chaque image
await page.evaluateOnNewDocument(() => {
  let vt = 0, cbs = [], id = 0;
  const now0 = Date.now();
  window.requestAnimationFrame = (cb) => { cbs.push([++id, cb]); return id; };
  window.cancelAnimationFrame = (x) => { cbs = cbs.filter(([i]) => i !== x); };
  performance.now = () => vt;
  Date.now = () => now0 + vt;
  const freeze = () => document.getAnimations().forEach((a) => { if (a.playState === "running") a.pause(); });
  window.__start = () => { document.getAnimations().forEach((a) => { a.pause(); a.currentTime = 0; }); };
  window.__tick = (ms) => {
    vt += ms;
    document.getAnimations().forEach((a) => {
      const end = a.effect?.getComputedTiming().endTime ?? 0;
      const t = (a.currentTime ?? 0) + ms * (a.playbackRate || 1);
      if (Number.isFinite(end) && t >= end) a.finish(); else { a.pause(); a.currentTime = t; }
    });
    const run = cbs; cbs = [];
    run.forEach(([, cb]) => { try { cb(vt); } catch (e) { console.error(e); } });
    freeze();
  };
  window.__freeze = freeze;
});

await page.goto("http://localhost:5192/", { waitUntil: "networkidle0" });
await page.evaluate(async () => {
  document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager"));
  await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
  await document.fonts.ready;
  if (window.innerWidth > 1000) {
    const c = document.createElement("div");
    c.id = "fake-cursor";
    c.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 2l15 10.5-6.6 1.3 3.9 7.4-2.9 1.5-3.9-7.5L4 20z" fill="#fff" stroke="#14201a" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    Object.assign(c.style, { position: "fixed", left: 0, top: 0, zIndex: 99999, pointerEvents: "none", transform: "translate(1180px,640px)", filter: "drop-shadow(0 2px 4px rgb(0 0 0 / .35))" });
    document.body.appendChild(c);
    addEventListener("mousemove", (e) => (c.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 2}px)`), { passive: true });
  }
  window.__start();
});

let f = 0;
async function frame() {
  await page.evaluate((ms) => window.__tick(ms), DT);
  await page.screenshot({ path: `${dir}/${String(f++).padStart(5, "0")}.jpg`, type: "jpeg", quality: 92 });
}
const wait = async (ms) => { for (let i = 0; i < Math.round(ms / DT); i++) await frame(); };
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let mx = 1180, my = 640;
async function moveTo(x, y, ms = 700) {
  const n = Math.max(1, Math.round(ms / DT)), x0 = mx, y0 = my;
  for (let i = 1; i <= n; i++) { const e = ease(i / n); await page.mouse.move(x0 + (x - x0) * e, y0 + (y - y0) * e); await frame(); }
  mx = x; my = y;
}
const center = (sel) => page.$eval(sel, (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
async function hover(sel, ms = 700) { const [x, y] = await center(sel); await moveTo(x, y, ms); }
async function scrollY(to, ms) {
  const from = await page.evaluate(() => scrollY);
  const n = Math.max(1, Math.round(ms / DT));
  for (let i = 1; i <= n; i++) { await page.evaluate((y) => scrollTo(0, y), from + (to - from) * ease(i / n)); await page.mouse.move(mx, my); await frame(); }
}
async function scrollToEl(sel, offset = 0, ms = 1400) {
  const to = await page.$eval(sel, (e, o) => Math.max(0, Math.min(e.getBoundingClientRect().top + scrollY - o, document.documentElement.scrollHeight - innerHeight)), offset);
  await scrollY(to, ms);
}
async function type(text) { for (const ch of text) { await page.keyboard.type(ch); await wait(110); } }

if (mode === "desktop") {
  await wait(2300); // ouverture : lettres, carré, valeurs
  await hover(".hero__actions .btn:first-child", 900); await wait(500);
  await hover(".hero__actions .btn:nth-child(2)", 500); await wait(400);
  await moveTo(1300, 700, 400);
  await scrollToEl(".news", 90, 1300); await wait(550);
  if (!trial) {
    await hover(".news__main-title", 700); await wait(500);
    await hover(".news__press", 600); await wait(400);
    await moveTo(1300, 760, 300);
    await scrollToEl("#bilan", 0, 1200); await wait(200);
    await scrollToEl(".figures", 140, 800); await wait(750);
    await hover(".figure:nth-child(2)", 600); await wait(400);
    await scrollToEl(".themes", 200, 900); await wait(200);
    await hover(".theme:nth-child(2) .theme__text", 600); await wait(400);
    await moveTo(1340, 760, 300);
    await scrollToEl(".pres", 230, 1300); await wait(850);
    await scrollToEl(".instances", 420, 900); await hover(".instances__title", 600); await wait(500);
    await moveTo(1340, 760, 300);
    await scrollToEl(".events", 330, 1300); await wait(700);
    await hover(".event:nth-child(1) .event__place", 600); await wait(400);
    await moveTo(1340, 760, 300);
    await scrollToEl(".terrain", 160, 1300); await wait(1100);
    await hover("#commune", 600);
    await page.click("#commune", { clickCount: 3 }); await page.keyboard.press("Backspace"); await wait(150);
    await type("Abobo"); await wait(150);
    await hover(".finder__btn", 500); await wait(150);
    await page.click(".finder__btn"); await wait(800);
    await moveTo(1340, 760, 400);
    await scrollToEl("#agir", 40, 1300); await wait(200);
    await scrollToEl(".agir__btns", 520, 1100); await wait(550);
    await hover(".agir__btns .btn:first-child", 600); await wait(450);
    await moveTo(1340, 760, 300);
    await scrollToEl(".videos", 330, 1300); await wait(350);
    await hover(".video:nth-child(2) .video__thumb", 600); await wait(600);
    await moveTo(1340, 500, 400);
    await scrollToEl(".footer", 0, 1350); await wait(2300);
    await scrollToEl(".footer__join", 140, 800); await wait(150);
    await hover(".footer__join .btn", 600); await wait(700);
  }
} else {
  await wait(3000);
  const stops = trial ? [[".news", 70]] : [[".news", 70], [".news__side", 70], ["#bilan", 0], [".figures", 70], [".themes", 70], [".pres", 70], [".pres__card", 70], [".instances", 200], [".events", 70], [".terrain", 0], [".levels", 70], [".finder", 120], ["#agir", 0], [".agir__photo1", 70], [".videos", 70], [".footer", 0], [".footer__cols", 70]];
  for (const [s, o] of stops) { await scrollToEl(s, o, 1300); await wait(1400); }
}
await browser.close();

const out = `video/${name}.mp4`;
execFileSync(FFMPEG, ["-v", "error", "-y", "-framerate", String(FPS), "-i", `${dir}/%05d.jpg`, "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", "-color_range", "tv", "-colorspace", "bt709", "-movflags", "+faststart", out]);
console.log(out, f, "images,", (f / FPS).toFixed(1), "s");
