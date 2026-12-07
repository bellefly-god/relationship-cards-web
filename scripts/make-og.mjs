import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const root = process.cwd();
const img = "data:image/webp;base64," + fs.readFileSync(path.join(root, "public/images/lakeside.webp")).toString("base64");

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#F6F2E9;font-family:"PingFang SC","Noto Sans SC",sans-serif;color:#49382F;overflow:hidden;position:relative}
.grain{position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")}
.wrap{position:relative;display:flex;align-items:center;gap:44px;height:100%;padding:56px 56px 56px 64px}
.copy{width:520px;display:flex;flex-direction:column;gap:20px}
.brand{display:flex;align-items:center;gap:12px}
.mark{width:44px;height:44px;border-radius:12px;background:#F5E4DF;display:grid;place-items:center;border:1px solid rgba(157,71,58,.14)}
.name{font-family:"Songti SC",serif;font-size:19px;font-weight:700;letter-spacing:.04em;color:#3A2C25}
.sub{font-size:10px;letter-spacing:.2em;color:#6B5D52;margin-top:3px}
h1{font-family:"Songti SC","Noto Serif SC",serif;font-size:58px;line-height:1.28;color:#3A2C25;letter-spacing:.01em;font-weight:700}
p{font-size:17px;line-height:1.75;color:#6B5D52;max-width:26em}
.tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:2px}
.tag{font-size:12px;padding:5px 10px;border-radius:5px;background:#FFFCF5;border:1px solid rgba(73,56,47,.1);color:#49382F}
.art{position:relative;flex:1;height:518px;border-radius:18px;overflow:hidden;box-shadow:0 26px 60px rgba(73,56,47,.18)}
.art img{width:100%;height:100%;object-fit:cover}
.badge{position:absolute;left:22px;bottom:22px;background:rgba(255,252,245,.94);border-radius:8px;padding:8px 14px;font-size:13px;color:#49382F;letter-spacing:.04em}
</style></head><body>
<div class="grain"></div>
<div class="wrap">
  <div class="copy">
    <div class="brand">
      <div class="mark"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9D473A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17a7 7 0 1 1 10 0l2 4H5z"/><path d="M12 16h.01"/><path d="M9 12h.01"/><path d="M15 10h.01"/><path d="M10 7h4"/></svg></div>
      <div><div class="name">关系互动卡</div><div class="sub">RELATIONSHIP CARDS</div></div>
    </div>
    <h1>抽一张卡，<br>靠近一点点。</h1>
    <p>用一个问题、一次挑战或一段回忆，为平常的一天多留一点温度。</p>
    <div class="tags"><span class="tag">199 张公开卡片</span><span class="tag">18 种关系</span><span class="tag">免费 · 无需注册</span></div>
  </div>
  <div class="art">
    <img src="${img}" alt="">
    <div class="badge">EST. 2026 · 湖边小屋</div>
  </div>
</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "load" });
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(root, "public/og.png") });
await browser.close();
console.log("og.png written");
