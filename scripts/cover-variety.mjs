import { chromium } from "playwright";

const BASE = process.env.BASE || "http://localhost:3102";
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  locale: "zh-CN",
});
const page = await ctx.newPage();
await page.goto(BASE + "/plaza", { waitUntil: "networkidle" });
await page.waitForTimeout(600);

const stat = await page.evaluate(() => {
  const tiles = [...document.querySelectorAll(".card-tile")].slice(0, 36);
  const imgs = tiles.map((t) => t.querySelector(".cover-art img")?.getAttribute("src") || "");
  const cls = tiles.map((t) => t.querySelector(".cover-art")?.className || "");
  return {
    total: tiles.length,
    uniqueImages: [...new Set(imgs)],
    uniqueClassCombos: new Set(cls).size,
    parent: document.querySelector(".card-tile")?.parentElement?.className || "",
    sample: tiles.slice(0, 6).map((_, i) => ({ img: imgs[i], cls: cls[i] })),
  };
});
console.log("封面多样性:", JSON.stringify(stat, null, 2));

await page.locator(".card-tile").first().scrollIntoViewIfNeeded();
await page.screenshot({ path: "/tmp/plaza-covers-1.png" });
await page.mouse.wheel(0, 700);
await page.waitForTimeout(400);
await page.screenshot({ path: "/tmp/plaza-covers-2.png" });
console.log("截图: /tmp/plaza-covers-1.png, /tmp/plaza-covers-2.png");

await browser.close();
