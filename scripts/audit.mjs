import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.BASE || "http://localhost:3100";
const OUT = path.join(process.cwd(), ".audit");
fs.mkdirSync(OUT, { recursive: true });

const routes = [
  ["/", "home"],
  ["/draw", "draw"],
  ["/plaza", "plaza"],
  ["/card/ru-guo-ke-yi-zai-jian-yi-ci", "card"],
  ["/create", "create"],
  ["/cards", "cards"],
  ["/invite", "invite"],
  ["/duo", "duo"],
  ["/profile", "profile"],
  ["/guide", "guide"],
  ["/about", "about"],
  ["/privacy", "privacy"],
  ["/plaza?relationship=family&activity=memory", "plaza-filtered"],
];

const report = { pages: [], links: [], consoleErrors: [], failedRequests: [] };
const browser = await chromium.launch();

for (const width of [1440, 390]) {
  const ctx = await browser.newContext({
    viewport: { width, height: width === 1440 ? 960 : 844 },
    deviceScaleFactor: 1,
    locale: "zh-CN",
  });
  for (const [route, name] of routes) {
    if (width === 390 && !["/", "/draw", "/card/ru-guo-ke-yi-zai-jian-yi-ci", "/plaza", "/create", "/duo", "/guide"].includes(route)) continue;
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
    page.on("requestfailed", (r) => {
      if (!r.url().includes("favicon")) report.failedRequests.push({ route, url: r.url(), err: r.failure()?.errorText });
    });

    const res = await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(600);

    const info = await page.evaluate(() => {
      const h1s = [...document.querySelectorAll("h1")].map((h) => h.textContent?.trim());
      const desc = document.querySelector('meta[name="description"]')?.getAttribute("content") || "";
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "";
      const og = document.querySelector('meta[property="og:image"]')?.getAttribute("content") || "";
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent || "");
      let ldOk = true;
      const types = [];
      for (const raw of ld) {
        try {
          const parsed = JSON.parse(raw);
          const arr = Array.isArray(parsed) ? parsed : [parsed];
          arr.forEach((o) => types.push(o["@type"]));
        } catch { ldOk = false; }
      }
      const imgs = [...document.images];
      return {
        title: document.title,
        h1s,
        descLen: desc.length,
        desc,
        canonical,
        og,
        ldTypes: types,
        ldOk,
        imgsNoAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
        imgsBroken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
        bodyHeight: document.body.scrollHeight,
        textLen: document.body.innerText.length,
      };
    });

    if (errors.length) report.consoleErrors.push({ route, width, errors });
    report.pages.push({ route, width, status: res?.status(), ...info, errors: errors.length });
    await page.screenshot({
      path: path.join(OUT, `${width}-${name}.png`),
      fullPage: width === 1440,
    });
    await page.close();
  }
  await ctx.close();
}

// link check on desktop
const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 } });
const page = await ctx.newPage();
const seen = new Set();
for (const [route] of routes.slice(0, 12)) {
  await page.goto(BASE + route, { waitUntil: "domcontentloaded" });
  const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
  for (const h of hrefs) {
    if (!h || h.startsWith("http") || h.startsWith("mailto") || h.startsWith("#")) continue;
    const clean = h.split("#")[0];
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    const r = await page.request.get(BASE + clean, { maxRedirects: 0 });
    report.links.push({ href: clean, status: r.status() });
  }
}
await ctx.close();
await browser.close();

fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
const badLinks = report.links.filter((l) => l.status >= 400);
console.log(JSON.stringify({
  pages: report.pages.map((p) => ({
    route: p.route, w: p.width, status: p.status, h1: p.h1s.length,
    titleLen: p.title.length, descLen: p.descLen, canon: !!p.canonical,
    og: !!p.og, ld: p.ldTypes, overflowX: p.overflowX, broken: p.imgsBroken.length,
    noAlt: p.imgsNoAlt, errors: p.errors,
  })),
  badLinks,
  consoleErrors: report.consoleErrors,
  failedRequests: report.failedRequests.slice(0, 10),
}, null, 2));
