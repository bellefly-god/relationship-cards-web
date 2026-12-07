import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "data/src");
const RELATIONSHIPS = [
  "couple", "dating", "spouse", "friends", "classmates", "family",
  "roommates", "colleagues", "close-friends", "best-friends", "siblings",
  "parent-child", "teammates", "partner", "travel-buddies", "pen-pals",
  "neighbors", "new-friends",
];
const ACTIVITIES = ["qna", "bond", "challenge", "memory", "expression", "choice"];

const AUTHOR_POOL = {
  couple: ["小柚子", "阿诚"],
  dating: ["小柚子", "椰椰"],
  spouse: ["春禾", "小满"],
  "close-friends": ["椰椰", "晚晴"],
  friends: ["阿诚", "春禾"],
  "best-friends": ["阿诚", "小满"],
  classmates: ["晚晴", "椰椰"],
  roommates: ["晚晴", "小满"],
  colleagues: ["小满", "阿诚"],
  family: ["春禾", "小满"],
  "parent-child": ["晚晴", "春禾"],
  "travel-buddies": ["椰椰", "小满"],
  "new-friends": ["椰椰", "小柚子"],
};

const hash = (s) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

// 1. 读取
const files = fs.readdirSync(SRC).filter((f) => f.endsWith(".txt")).sort();
const raw = [];
for (const f of files) {
  const lines = fs.readFileSync(path.join(SRC, f), "utf8").split("\n");
  for (const line of lines) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const parts = t.split("|");
    if (parts.length !== 9) {
      console.error(`字段数错误 ${f}: ${parts.length} —— ${t.slice(0, 40)}`);
      continue;
    }
    const [slug, title, summary, question, followUp, instruction, relationship, activity, scene] = parts.map((p) => p.trim());
    raw.push({ slug, title, summary, question, followUp, instruction, relationship, activity, scene, file: f });
  }
}
console.log(`读取 ${raw.length} 条`);

// 2. 校验
const problems = [];
const seen = new Set();
for (const c of raw) {
  const tag = c.slug || c.title;
  if (!/^[a-z0-9-]+$/.test(c.slug)) problems.push(`${tag}: slug 格式非法`);
  if (seen.has(c.slug)) problems.push(`${tag}: slug 重复`);
  seen.add(c.slug);
  if (!RELATIONSHIPS.includes(c.relationship)) problems.push(`${tag}: 关系非法 ${c.relationship}`);
  if (!ACTIVITIES.includes(c.activity)) problems.push(`${tag}: 活动非法 ${c.activity}`);
  if (c.title.length < 3 || c.title.length > 14) problems.push(`${tag}: 标题长度 ${c.title.length}`);
  if (c.summary.length < 8 || c.summary.length > 46) problems.push(`${tag}: 简述长度 ${c.summary.length}`);
  if (c.question.length < 14 || c.question.length > 72) problems.push(`${tag}: 问题长度 ${c.question.length}`);
  if (c.followUp.length < 8 || c.followUp.length > 52) problems.push(`${tag}: 追问长度 ${c.followUp.length}`);
  if (c.instruction.length < 20 || c.instruction.length > 92) problems.push(`${tag}: 说明长度 ${c.instruction.length}`);
  if (c.scene.length < 10 || c.scene.length > 42) problems.push(`${tag}: 场景长度 ${c.scene.length}`);
  // 惩罚 / 赌注 / 酒精 / 强制服从
  const all = `${c.question}${c.followUp}${c.instruction}`;
  for (const bad of ["自罚", "罚你", "罚他", "罚站", "罚酒", "赌注", "拼酒", "学猫叫", "撒娇", "不许生气", "不许讲道理", "揭短", "骂街"]) {
    if (all.includes(bad)) problems.push(`${tag}: 含风险词「${bad}」`);
  }
}
if (problems.length) {
  console.log(`\n⚠️ 校验问题 ${problems.length} 条：`);
  problems.forEach((p) => console.log("  - " + p));
} else {
  console.log("✅ 校验全部通过");
}

// 3. 排序编号（按关系分组，保持组内原顺序）
const ordered = [];
for (const rel of RELATIONSHIPS) {
  ordered.push(...raw.filter((c) => c.relationship === rel));
}
const leftovers = raw.filter((c) => !RELATIONSHIPS.includes(c.relationship));
ordered.push(...leftovers);

const cards = ordered.map((c, i) => {
  const n = String(22 + i).padStart(3, "0");
  const pool = AUTHOR_POOL[c.relationship] ?? ["椰椰"];
  const author = pool[hash(c.slug) % pool.length];
  const likes = 180 + (hash(c.slug + "likes") % 1720);
  const day = new Date(Date.UTC(2026, 5, 1) + i * 86400000);
  const date = day.toISOString().slice(0, 10);
  return {
    slug: c.slug,
    number: n,
    title: c.title,
    summary: c.summary,
    question: c.question,
    followUp: c.followUp,
    instruction: c.instruction,
    relationship: c.relationship,
    activity: c.activity,
    author,
    likes,
    cover: c.activity,
    date,
    scene: c.scene,
  };
});

// 4. 输出
const outPath = path.join(ROOT, "data/cards-import.json");
fs.writeFileSync(outPath, JSON.stringify(cards, null, 2) + "\n", "utf8");
console.log(`\n写出 ${outPath}（${cards.length} 张）`);

// 5. 统计
const byRel = {};
const byAct = {};
for (const c of cards) {
  byRel[c.relationship] = (byRel[c.relationship] || 0) + 1;
  byAct[c.activity] = (byAct[c.activity] || 0) + 1;
}
console.log("\n关系分布：");
for (const r of RELATIONSHIPS) console.log(`  ${r.padEnd(16)} ${byRel[r] || 0}`);
console.log("\n活动分布：");
for (const a of ACTIVITIES) console.log(`  ${a.padEnd(12)} ${byAct[a] || 0}`);

const avg = (k) => Math.round(cards.reduce((s, c) => s + c[k].length, 0) / cards.length);
console.log(`\n平均长度：问题 ${avg("question")} / 追问 ${avg("followUp")} / 说明 ${avg("instruction")} / 场景 ${avg("scene")}`);

// 质量复检：退出机制覆盖率、泛问开头
const hasExit = cards.filter((c) => /可以|不想|不用|跳过|随时停|不追问|不评价|讲到哪|自己决定|换一张|换话题|不勉强|照实说/.test(c.instruction + c.followUp));
const vague = cards.filter((c) => /^说说|^聊聊|^分享/.test(c.question));
console.log(`含退出/边界机制：${hasExit.length}/${cards.length} (${Math.round(hasExit.length / cards.length * 100)}%)`);
console.log(`泛问式开头：${vague.length}/${cards.length}`);
