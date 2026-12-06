# 关系互动卡 · Web V1.0 审核报告

审核时间：2026-12-06
线上地址：https://relationship-cards-web.vercel.app
代码仓库：https://github.com/bellefly-god/relationship-cards-web
技术栈：Next.js 16.5（App Router / SSG）+ TypeScript，无后端、无数据库

---

## 一、结论

| 维度 | 结果 |
| --- | --- |
| 构建 | 通过，37 个页面预渲染（29 个可索引 URL） |
| 交互流程 | 23 / 23 项通过（Playwright 真实浏览器） |
| 控制台错误 | 0（全站 20 次页面加载） |
| 死链 | 0（跨 12 个页面收集的全部内部链接） |
| Lighthouse 移动端 | 性能 96–99（多次波动）/ 无障碍 100 / 最佳实践 100 / SEO 100 |
| Lighthouse 桌面端 | 性能 98 / 无障碍 100 / 最佳实践 100 / SEO 100 |
| LCP / CLS | 2.1–2.2s / 0（移动端模拟 4G，Google 良好阈值 2.5s） |
| 横向溢出 | 0（1440 / 390 两档全部页面） |
| 图片缺失 alt | 0 |

---

## 二、功能审核

用 Playwright 在真实 Chromium 中跑完整路径，不只看页面能否打开。

### 抽卡
- 点「启动扭蛋」后进入三阶段动画（摇晃 → 滚动 → 弹出），约 2.1s 后跳转卡片详情。
- 随机池按关系 + 互动类型 + 来源实时过滤；同轮不重复上一张。
- 选「家人」筛选后抽到的卡片关系标签为「家人」，筛选生效。
- 筛选组合为空时给出提示与「去创建」入口，不出现死循环。
- 移动端筛选默认折叠，点「筛选关系与题型（N）」展开并自动滚动到位。

### 卡片详情
- 收藏可切换，刷新后状态保留（localStorage）。
- 完成互动、再抽一次、跳过、邀请朋友、复制链接均可用。
- 复制链接使用 Clipboard API，失败时提示手动复制。

### 创建卡片
- 空表单发布被拦截，标题与问题各给一条错误提示（2 条）。
- 实时预览随输入更新，封面随「图案风格」切换。
- 「预览效果」打开模态框，Esc 可关闭；「确认发布」后进入成功页。
- 发布后卡片出现在「我的卡片」，可切换公开/私有、删除、再次编辑（回填标题正确）。
- 草稿可保存、在「草稿」标签下发布。
- 自建卡片走 `/my-card/[slug]` 本地路由，不会落到静态 404。

### 双人同玩
- 邀请页生成 6 位邀请码，复制链接带 code 与卡片参数。
- 「模拟朋友加入」进入双人页；提交回答后轮到第二位玩家，两次提交后进入完成态并展示两条回答。
- 「下一张卡片」换卡并重置回合；「重玩这张」清空回答。
- 刷新后从 localStorage 恢复会话。

### 我的卡片 / 个人资料
- 统计（已创建/已公开/草稿/收藏）、标签筛选、收藏区均正常。
- 昵称修改保存后刷新仍在；恢复默认可用。

### 已知限制（产品约束，非遗漏）
- 双人模式是本地演示：状态存浏览器，不会真的推送给对方。
- 没有账号系统与后端，换设备/清缓存后自建卡片与收藏会丢失。
- 头像上传为固定素材，按钮给出说明。
- 卡片封面为 6 张水彩素材复用，21 张卡片共享图案。

---

## 三、SEO 审核

### 已落实
- **渲染方式**：全部内容页 SSG 预渲染，HTML 直出正文，不依赖 JS。
- **标题**：每页唯一，`页面主题 · 关键词｜关系互动卡` 模板；首页使用绝对标题避免重复品牌词。
- **描述**：每页独立，长度 44–88 字，含关系/类型关键词。
- **Canonical**：每页自引用绝对地址；筛选参数不产生重复 canonical（统一指向 `/plaza`）。
- **结构化数据**：WebSite + SearchAction、Organization、BreadcrumbList、ItemList、CollectionPage、CreativeWork、Article、FAQPage（10 问）、HowTo（3 步）、AboutPage。
- **站点地图**：`/sitemap.xml` 收录 29 个 URL，含全部 21 张卡片与更新日期。
- **robots.txt**：允许抓取，屏蔽 `/cards`、`/duo`、`/profile`、`/my-card/`，声明 sitemap 与 host。
- **语义与可访问性**：每页 1 个 h1、层级正确的 h2/h3、跳过导航链接、面包屑、图片 alt、表单 label、`aria-pressed`/`aria-current`、键盘可达、焦点可见。
- **分享卡片**：1200×630 OG 图，Open Graph + Twitter Card 完整。
- **性能**：WebP 多尺寸（600/960/1200）、首屏图片 `fetchPriority=high`、其余懒加载、图片标注宽高避免 CLS、静态资源一年 immutable 缓存。
- **安全头**：nosniff、SAMEORIGIN、strict-origin-when-cross-origin。

### 需要你后续做的（站外）
1. Google Search Console 与 Bing Webmaster 提交 sitemap，验证域名。
2. 若绑定自有域名，把 `NEXT_PUBLIC_SITE_URL` 改成正式域名并重新部署（当前 canonical/sitemap 均指向 vercel.app）。
3. 观察 2–4 周索引覆盖率，优先看 21 张卡片页的长尾词。

---

## 四、GEO（生成式引擎优化）审核

目标是让 ChatGPT、Perplexity、Claude、Google AI Overviews 能抓到并愿意引用。

### 已落实
- **答案先行**：首页有「关系互动卡是什么？」定义块（约 120 字，含 21 张 / 15 种 / 6 类 / 免费 / 更新时间），AI 可直接摘取。
- **可引用的事实密度**：`/guide` 给出玩法步骤、6 种类型对照表、不同关系的推荐卡、5 条提问原则、10 条 FAQ；`/about` 给出设计原则与内容生产流程（E-E-A-T）。
- **结构化问答**：FAQPage 的 10 组问答与页面可见文本一致，不存在隐藏内容。
- **HowTo**：3 步抽卡流程带 URL，便于 AI 复述操作。
- **llms.txt**：`/llms.txt` 提供站点摘要、核心页面、示例卡片、6 条关键事实与引用建议。
- **AI 爬虫策略**：robots.txt 显式允许 GPTBot、OAI-SearchBot、ClaudeBot、PerplexityBot、Google-Extended、Applebot-Extended、CCBot、Bytespider 等。
- **实体一致性**：全站统一使用「关系互动卡 / Relationship Cards」，Organization 带 logo、email、成立年份。
- **可抓取的静态正文**：定义、FAQ、表格均在 HTML 源码中，curl 即可读到。
- **语义 HTML**：article/section/nav/table/dl 结构清晰，标题即问题，正文即答案。

### 建议后续补强
1. 有正式域名后，在 Organization 的 `sameAs` 填入公众号、小红书、X 等主页，强化实体。
2. 每月新增 2–3 张卡片，保持 `dateModified` 真实更新，AI 引擎偏好新鲜内容。
3. 用品牌词 + 长尾问题（如「情侣睡前聊什么」）做站外内容分发，反哺引用。

---

## 五、修复记录（本轮审核发现并已修）

1. 扭蛋机 PNG 带米色底，在页面露出方形色块 → `mix-blend-mode: multiply` 融合。
2. 创建页底部操作栏遮住「可见范围」→ 改为 sticky 布局并加入底部留白。
3. 广场搜索框被排序标签挤窄 → 排序独立成行，移动端筛选按钮右对齐。
4. 移动端筛选面板占满首屏、扭蛋机需下滑才可见 → 默认折叠 + 展开按钮。
5. 主按钮白字对比度 3.0:1（不达 AA）→ 主色调整为 #BB573C（4.6:1），hover/active 同步加深。
6. 页脚说明与表单提示文字对比度不足 → 改用次级文字色。
7. 品牌链接 `aria-label` 与可见文本不一致 → 移除多余标签。
8. 卡片图在移动端加载 1200w 过大 → 新增 960w，按需选择。
9. 自建卡片跳转静态路由 404 → 增加 `/my-card/[slug]` 本地读取路由。

---

## 六、复现方式

```bash
npm install
npm run dev            # 本地开发
npm run build && npm start
node scripts/audit.mjs # 页面/链接/元数据/溢出检查
node scripts/flows.mjs # 23 项交互流程
node scripts/make-og.mjs # 重新生成 OG 图
```

报告原始数据在 `.audit/report.json` 与 `.audit/flows/results.json`（已加入 .gitignore）。
