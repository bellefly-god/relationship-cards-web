import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.BASE || "http://localhost:3100";
const OUT = path.join(process.cwd(), ".audit/flows");
fs.mkdirSync(OUT, { recursive: true });
const results = [];
const ok = (name, pass, note = "") => {
  results.push({ name, pass, note });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${note ? " — " + note : ""}`);
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 }, locale: "zh-CN" });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

// 1. gacha draw
await page.goto(BASE + "/draw", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /启动扭蛋/ }).click();
await page.waitForURL(/\/card\//, { timeout: 8000 }).then(() => ok("抽卡跳转详情", true, page.url().split("/").pop()))
  .catch(() => ok("抽卡跳转详情", false));
await page.waitForLoadState("networkidle");
ok("详情页 H1 存在", (await page.locator("h1").count()) === 1, await page.locator("h1").innerText());
await page.screenshot({ path: path.join(OUT, "1-detail.png"), fullPage: true });

// 2. favorite toggle
const favBtn = page.getByRole("button", { name: /收藏这张卡|取消收藏/ });
await favBtn.click();
await page.waitForTimeout(300);
const favText = await page.locator(".detail-actions").innerText();
ok("收藏状态切换", /已收藏/.test(favText), favText.replace(/\n/g, " ").slice(0, 60));
await page.reload({ waitUntil: "networkidle" });
ok("收藏刷新后保留", /已收藏/.test(await page.locator(".detail-actions").innerText()));

// 3. draw with filters
await page.goto(BASE + "/draw", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "家人", exact: true }).click();
await page.getByRole("button", { name: /启动扭蛋/ }).click();
await page.waitForURL(/\/card\//, { timeout: 8000 });
await page.waitForLoadState("networkidle");
const relTag = await page.locator(".detail-top .tag").first().innerText();
ok("按关系筛选抽卡", relTag.includes("家人"), "抽到 " + relTag);

// 4. plaza search + filter + pagination
await page.goto(BASE + "/plaza", { waitUntil: "networkidle" });
await page.getByPlaceholder("搜索卡片名称、作者或关键词").fill("室友");
await page.waitForTimeout(600);
const countText = await page.locator("p.muted").first().innerText();
ok("广场搜索", /共\s*[1-9]\d*\s*张/.test(countText), countText);
await page.getByRole("button", { name: "重置" }).click();
// 等重置真的生效（搜索框清空）再点页码，冷启动时 React 还没重渲染会点空
await page
  .waitForFunction(
    () => {
      const el = document.querySelector(
        'input[placeholder="搜索卡片名称、作者或关键词"]',
      );
      return el && el.value === "";
    },
    null,
    { timeout: 6000 },
  )
  .catch(() => {});
await page.waitForTimeout(300);
await page
  .locator(".pagination .page-btn")
  .filter({ hasText: /^02$/ })
  .first()
  .click();
await page.waitForURL(/page=2/, { timeout: 8000 }).catch(() => {});
ok("广场分页", page.url().includes("page=2"), page.url().split("?")[1] || "");
await page.screenshot({ path: path.join(OUT, "4-plaza.png"), fullPage: true });

// 5. create flow with validation
await page.goto(BASE + "/create", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /发布卡片/ }).click();
await page.waitForTimeout(400);
const errShown = await page.locator(".field-error").count();
ok("创建校验拦截", errShown >= 2, `${errShown} 个错误提示`);
await page.getByLabel("卡片标题").fill("雨天里的那把伞");
await page.getByLabel("卡片内容").fill("你还记得那次一起躲雨的屋檐吗？当时你在想什么？");
await page.getByLabel("互动说明").fill("先各自说一分钟，不要打断。");
await page.getByRole("button", { name: /预览效果/ }).click();
await page.waitForTimeout(400);
ok("预览弹窗打开", await page.getByRole("dialog").isVisible());
await page.screenshot({ path: path.join(OUT, "5-preview.png") });
await page.getByRole("button", { name: /确认发布/ }).click();
await page.waitForTimeout(700);
ok("发布成功页", /已经发布/.test(await page.locator("h1").innerText()), await page.locator("h1").innerText());
await page.screenshot({ path: path.join(OUT, "5-published.png"), fullPage: true });

// 6. my cards shows new card + manage
await page.getByRole("link", { name: /查看我的卡片/ }).click();
await page.waitForLoadState("networkidle");
await page.waitForSelector(".card-title", { timeout: 5000 }).catch(() => {});
await page.waitForTimeout(600);
const titles = await page.locator(".card-title").allInnerTexts();
ok("我的卡片出现新卡", titles.includes("雨天里的那把伞"), titles.join(" / ").slice(0, 60));
await page.locator(".card-tile").first().hover();
await page.getByRole("button", { name: "切换可见范围" }).first().click();
await page.waitForTimeout(300);
const manageLabel = await page.locator(".card-tile .card-manage button").first().innerText();
ok("可见范围切换", manageLabel.includes("设为公开"), manageLabel);
await page.screenshot({ path: path.join(OUT, "6-cards.png"), fullPage: true });

// 7. edit local card
await page.locator(".card-tile .card-title").first().click();
await page.waitForURL(/\/my-card\//, { timeout: 5000 }).catch(() => {});
ok("打开本机卡片", page.url().includes("/my-card/"), page.url().split("/").pop());
await page.getByRole("link", { name: /编辑这张卡/ }).click();
await page.waitForTimeout(700);
const titleVal = await page.getByLabel("卡片标题").inputValue();
ok("编辑回填", titleVal === "雨天里的那把伞", titleVal);

// 8. duo flow
await page.goto(BASE + "/invite?card=ru-guo-ke-yi-zai-jian-yi-ci", { waitUntil: "networkidle" });
const codeText = await page.locator(".detail-card").innerText();
ok("邀请码生成", /邀请码 · [A-Z0-9]{6}/.test(codeText), (codeText.match(/邀请码 · [A-Z0-9]{6}/) || [""])[0]);
await page.getByRole("button", { name: /模拟朋友加入/ }).click();
await page.waitForURL(/\/duo/, { timeout: 5000 });
await page.waitForLoadState("networkidle");
await page.getByPlaceholder(/我记得那天下了很小的雨/).fill("我记得那天你穿了一件灰色的外套。");
await page.getByRole("button", { name: /提交回答/ }).click();
await page.waitForTimeout(400);
const turn2 = await page.locator("#turn-title").innerText();
ok("双人轮换到第二人", turn2.includes("小满"), turn2);
await page.getByPlaceholder(/我记得窗边的光/).fill("我记得窗边那盏灯是暖黄色的。");
await page.getByRole("button", { name: /提交回答/ }).click();
await page.waitForTimeout(400);
ok("双人完成态", /都已完成/.test(await page.locator("#turn-title").innerText()));
await page.screenshot({ path: path.join(OUT, "8-duo-done.png"), fullPage: true });
await page.getByRole("button", { name: /下一张卡片/ }).click();
await page.waitForTimeout(400);
ok("换下一张卡", /轮到小柚子/.test(await page.locator("#turn-title").innerText()));

// 9. profile save
await page.goto(BASE + "/profile", { waitUntil: "networkidle" });
await page.getByLabel("昵称").fill("阿杰");
await page.getByRole("button", { name: /保存修改/ }).click();
await page.waitForTimeout(300);
await page.reload({ waitUntil: "networkidle" });
ok("资料本地保存", (await page.getByLabel("昵称").inputValue()) === "阿杰");

// 10. mobile tab bar + draw filter toggle
const m = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const mp = await m.newPage();
await mp.goto(BASE + "/draw", { waitUntil: "networkidle" });
const toggle = mp.getByRole("button", { name: /筛选关系与题型/ });
ok("手机筛选折叠入口", await toggle.isVisible());
await toggle.click();
await mp.waitForTimeout(600);
ok("手机筛选展开", await mp.locator("#draw-filters").isVisible());
await mp.screenshot({ path: path.join(OUT, "10-mobile-filter.png") });
await mp.getByRole("button", { name: "收起筛选" }).click();
await mp.waitForTimeout(300);
await mp.goto(BASE + "/", { waitUntil: "networkidle" });
const tabbar = await mp.locator(".tabbar a").count();
ok("手机底部导航", tabbar === 5, `${tabbar} 个入口`);
await m.close();

ok("无 JS 运行时错误", errors.filter((e) => !e.includes("favicon")).length === 0, errors.slice(0, 3).join(" | "));

await browser.close();
fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify(results, null, 2));
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
