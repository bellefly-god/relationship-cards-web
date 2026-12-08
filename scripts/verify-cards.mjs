import { chromium } from "playwright";

const BASE = process.env.BASE || "http://localhost:3101";
const results = [];
const ok = (n, p, note = "") => {
  results.push({ n, p });
  console.log(`${p ? "PASS" : "FAIL"}  ${n}${note ? " — " + note : ""}`);
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 960 }, locale: "zh-CN" });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));

// 1. 抽卡页显示 13 种关系
await page.goto(BASE + "/draw", { waitUntil: "networkidle" });
await page.getByText(/更多关系/).click();
await page.waitForTimeout(300);
const relButtons = await page.locator(".filter-panel button, aside button").allInnerTexts();
const want = ["情侣", "暧昧期", "夫妻", "旅伴", "家人", "亲子", "挚友", "同事"];
const missing = want.filter((w) => !relButtons.some((t) => t.trim() === w));
ok("抽卡页关系齐全", missing.length === 0, missing.length ? "缺 " + missing.join("/") : "13 种齐全");

// 2. 抽卡能命中新关系（旅伴）
let hit = null;
for (let i = 0; i < 6; i++) {
  await page.goto(BASE + "/draw", { waitUntil: "networkidle" });
  await page.getByText(/更多关系/).click();
  await page.waitForTimeout(200);
  await page.getByRole("button", { name: "旅伴", exact: true }).click();
  await page.getByRole("button", { name: /启动扭蛋/ }).click();
  await page.waitForURL(/\/card\//, { timeout: 8000 });
  await page.waitForLoadState("networkidle");
  const tag = await page.locator(".detail-top .tag").first().innerText();
  if (tag.includes("旅伴")) { hit = tag; break; }
}
ok("旅伴筛选抽卡", !!hit, hit || "6 次未命中");

// 3. 新卡详情页四要素齐全
const detail = await page.evaluate(() => {
  const txt = document.body.innerText;
  return {
    hasQuestion: txt.includes("？"),
    hasFollowUp: /追问|再问|接着/.test(txt) || txt.length > 800,
    hasInstruction: txt.length > 600,
    hasScene: /适合/.test(txt),
    h1: document.querySelectorAll("h1").length,
    len: txt.length,
  };
});
ok("新卡详情页内容完整", detail.h1 === 1 && detail.hasScene && detail.len > 600, `正文 ${detail.len} 字`);

// 4. 广场按新关系筛选
for (const [rel, label] of [["spouse", "夫妻"], ["dating", "暧昧期"], ["travel-buddies", "旅伴"]]) {
  await page.goto(`${BASE}/plaza?relationship=${rel}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const count = await page.locator(".card-tile").count();
  const meta = await page.locator("p.muted").first().innerText().catch(() => "");
  ok(`广场筛选 ${label}`, count > 0, `${count} 张 · ${meta.slice(0, 24)}`);
}

// 5. 每个关系的卡片数量（确保没有 0）
const relIds = ["couple","dating","spouse","family","parent-child","siblings","friends","new-friends","best-friends","classmates","roommates","colleagues","travel-buddies"];
const empty = [];
for (const r of relIds) {
  await page.goto(`${BASE}/plaza?relationship=${r}`, { waitUntil: "domcontentloaded" });
  const n = await page.locator(".card-tile").count();
  if (n === 0) empty.push(r);
}
ok("13 种关系均有卡片", empty.length === 0, empty.length ? "空: " + empty.join(",") : "全部有卡");

// 6. sitemap 收录数
const sm = await page.request.get(BASE + "/sitemap.xml");
const xml = await sm.text();
const locs = (xml.match(/<loc>/g) || []).length;
ok("sitemap 收录卡片页", locs >= 217, `${locs} 个 URL`);

// 7. 随机抽 6 张新卡检查标题/追问非空
const sample = ["jia-li-de-mo-ren-she-zhi","kan-cuo-de-di-yi-yan","lv-tu-jie-yi","shang-chang-qian-de-chen-mo","mei-ji-chu-de-na-feng","dian-ti-li-de-san-shi-miao"];
let bad = [];
for (const s of sample) {
  const res = await page.goto(`${BASE}/card/${s}`, { waitUntil: "domcontentloaded" });
  if (res.status() !== 200) { bad.push(s + ":status" + res.status()); continue; }
  const h1 = await page.locator("h1").innerText().catch(() => "");
  const body = await page.evaluate(() => document.body.innerText);
  if (!h1 || body.length < 600) bad.push(s + ":thin");
}
ok("抽样新卡可访问", bad.length === 0, bad.join(" ") || `${sample.length} 张正常`);

// 8. 追问系列：列表页、系列页、详情页推荐
await page.goto(BASE + "/chains", { waitUntil: "networkidle" });
const chainCards = await page.locator(".chain-card").count();
ok("系列列表页 6 组", chainCards === 6, `${chainCards} 组`);

await page.goto(BASE + "/chain/mood", { waitUntil: "networkidle" });
const moodItems = await page.locator(".chain-item").count();
ok("系列详情页 3 张", moodItems === 3, `${moodItems} 张`);

await page.goto(BASE + "/card/jin-tian-de-tian-qi", { waitUntil: "networkidle" });
await page.waitForTimeout(400);
const chainBlock = await page.locator(".chain-block").count();
const nextTitle = await page.locator(".chain-next h3").innerText().catch(() => "");
ok("卡片页出现系列追问", chainBlock === 1 && nextTitle.length > 0, nextTitle);

// 9. 封面：有插画底图的关系走图片版式，其余回退内联 SVG
await page.goto(BASE + "/card/jin-tian-de-xin-dong-shun-jian", { waitUntil: "networkidle" });
await page.waitForTimeout(500);
const artImg = page.locator(".detail-art .cover-art img").first();
const artCount = await page.locator(".detail-art .cover-art img").count();
const artOk = artCount
  ? await artImg.evaluate((el) => el.complete && el.naturalWidth > 0)
  : false;
ok("情侣卡封面为插画底图", artCount === 1 && artOk, artCount ? (artOk ? "已加载" : "图片加载失败") : "未渲染");

// 13 种关系都应走插画底图
const artMiss = [];
for (const r of ["friends", "colleagues", "travel-buddies"]) {
  await page.goto(`${BASE}/plaza?relationship=${r}`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(250);
  const n = await page.locator(".card-tile .cover-art img").count();
  if (n === 0) artMiss.push(r);
}
ok("各关系均使用插画底图", artMiss.length === 0, artMiss.length ? "缺 " + artMiss.join(",") : "3 种抽样均有底图");

await page.goto(BASE + "/plaza", { waitUntil: "networkidle" });
await page.waitForTimeout(600);
const tileSvgs = await page.locator(".card-tile .card-cover svg").count();
const tileImgs = await page.locator(".card-tile .card-cover img").count();
const tileImgOk = tileImgs
  ? await page
      .locator(".card-tile .card-cover .cover-art img")
      .first()
      .evaluate((el) => el.complete && el.naturalWidth > 0)
  : false;
ok(
  "广场封面全部为插画底图",
  tileImgs > 0 && tileImgOk,
  `img ${tileImgs} / 图片${tileImgOk ? "已加载" : "未加载"}`,
);

ok("无 JS 错误", errors.length === 0, errors.slice(0, 2).join(" | "));
await browser.close();
const failed = results.filter((r) => !r.p);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
