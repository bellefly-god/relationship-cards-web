import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { CARDS } from "@/lib/cards";
import { ACTIVITIES, RELATIONSHIPS } from "@/lib/relationships";
import {
  buildMetadata,
  breadcrumbJsonLd,
  faqJsonLd,
  howToJsonLd,
} from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "玩法指南 · 关系互动卡怎么玩（完整步骤与常见问题）",
  description:
    "关系互动卡的完整玩法：怎么选关系和互动类型、怎么抽卡、两个人怎么轮流回答、怎么自己创建卡片，以及 10 个常见问题。含 6 种互动类型的适用场景对照。",
  path: "/guide",
  keywords: [
    "关系互动卡怎么玩",
    "话题卡玩法",
    "双人问答怎么玩",
    "破冰问题怎么问",
    "情侣聊天话题",
  ],
  type: "article",
  publishedTime: "2026-11-01T08:00:00+08:00",
  modifiedTime: "2026-12-06T08:00:00+08:00",
});

const FAQS = [
  {
    q: "关系互动卡是什么？免费吗？",
    a: `关系互动卡是一个中文关系话题卡工具，提供 ${CARDS.length} 张公开卡片，覆盖情侣、夫妻、朋友、家人、室友、同事等 ${RELATIONSHIPS.length} 种关系。全部功能免费，不需要付费解锁，也没有广告弹窗。`,
  },
  {
    q: "需要注册账号才能用吗？",
    a: "不需要。打开网页就能抽卡、创建卡片和双人同玩。站点没有账号系统，也没有后端数据库，所以不存在注册、登录或找回密码的流程。",
  },
  {
    q: "我回答的内容会被保存或上传吗？",
    a: "不会。回答只存在于当前页面，刷新即消失；收藏、草稿和个人资料保存在你浏览器的 localStorage 里，不会发送到服务器。我们不做永久关系空间，也不保存聊天记录。",
  },
  {
    q: "关系互动卡适合哪些关系？",
    a: `目前覆盖 ${RELATIONSHIPS.length} 种关系：${RELATIONSHIPS.map((r) => r.name).join("、")}。每种关系都有对应的问题，从第一次见面的破冰到认识多年的深聊都能用。`,
  },
  {
    q: "两个人怎么一起玩？",
    a: "在卡片详情页点「邀请朋友」，复制链接发给对方，或者点「模拟朋友加入」直接进入双人页。两个人轮流回答同一张卡：一个人说，另一个人只听，说完再交换，中途不打断。",
  },
  {
    q: "抽到的卡片不喜欢怎么办？",
    a: "直接点「再抽一次」，同一轮里不会立刻重复上一张。也可以在抽卡页左侧先筛关系（例如只看「家人」）和互动类型（例如只看「回忆」），缩小范围再抽。",
  },
  {
    q: "可以自己创建卡片吗？",
    a: "可以。在创建页选择关系与互动类型，写下标题、问题和互动说明，右侧会实时预览封面效果。可以保存草稿、设为私有，或发布到自己的卡片库。创建的卡片会保存在本机浏览器。",
  },
  {
    q: "手机上能用吗？",
    a: "能。页面按 1440、768、390 三个宽度适配，手机上底部有固定导航栏，抽卡、筛选、创建和双人回答都可以完成。",
  },
  {
    q: "和普通的「聊天话题列表」有什么区别？",
    a: "话题列表给你一堆问题，卡片给你一次有结构的对话：一张卡只问一件事，附带互动说明（谁先说、能不能打断、要不要交换），并限定关系与类型。它更接近一次十分钟的仪式，而不是一份可刷的清单。",
  },
  {
    q: "卡片多久更新一次？",
    a: `公开卡片会持续补充，当前版本为 ${CARDS.length} 张（2026-12-06 更新）。`,
  },
];

export default function GuidePage() {
  return (
    <div className="container">
      <article className="prose-page">
        <nav aria-label="面包屑" className="eyebrow" style={{ marginBottom: 14 }}>
          <Link href="/">首页</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">玩法指南</span>
        </nav>

        <h1>关系互动卡怎么玩：完整玩法指南</h1>
        <p className="updated">
          由 {SITE.author} 维护 · 更新于 2026-12-06 · 阅读约 6 分钟
        </p>

        <div className="callout">
          <p>
            <strong>一句话答案：</strong>
            关系互动卡是一种把「聊什么」变成具体动作的工具。你先选关系和互动类型，系统随机给出一张带问题的卡片，两个人轮流回答，听完对方再交换。全程不需要注册，回答不会被保存。
          </p>
        </div>

        <h2 id="what">什么是关系互动卡</h2>
        <p>
          关系互动卡（Relationship Cards）是一套中文关系话题卡，当前有 {CARDS.length}{" "}
          张公开卡片，覆盖 {RELATIONSHIPS.length} 种关系和 {ACTIVITIES.length}{" "}
          种互动类型。每张卡只做一件事：给出一个问题，和一段怎么聊的说明。
        </p>
        <p>
          它解决的不是「没话题」，而是「有话但说不出口」。日常对话常常停在天气、工作和晚饭吃了什么；卡片的作用是给对话一个允许深入的理由——不是审问，也不是心理测试，而是一次有边界的交换。
        </p>
        <p>
          和常见的「100 个聊天问题」清单相比，卡片多了三样东西：关系限定（这个问题是问情侣的，不是问同事的）、互动规则（谁先说、能不能打断）、以及一个可以停下来的结尾。
        </p>

        <h2 id="steps">三步开始</h2>
        <ol>
          <li>
            <strong>选关系和类型。</strong> 在{" "}
            <Link href="/draw">抽卡页</Link>{" "}
            左侧选择。不确定就保持「全部」，先抽一张看看。
          </li>
          <li>
            <strong>启动扭蛋机。</strong>{" "}
            点「启动扭蛋」，系统会从符合条件的卡片里随机抽一张，展示问题、互动说明和封面。
          </li>
          <li>
            <strong>轮流回答。</strong>{" "}
            一个人先答，另一个人只听；说完再交换。想追问就用卡片上的追问句，不想答可以说「这个下次再讲」。
          </li>
        </ol>

        <h2 id="types">6 种互动类型怎么选</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>类型</th>
                <th>适合的场景</th>
                <th>不太适合</th>
              </tr>
            </thead>
            <tbody>
              {ACTIVITIES.map((a) => (
                <tr key={a.id}>
                  <td>
                    <strong>{a.name}</strong>（{a.en}）
                  </td>
                  <td>{a.blurb}</td>
                  <td>
                    {a.id === "challenge"
                      ? "刚认识、还没建立安全感的时候"
                      : a.id === "memory"
                        ? "认识不到一周、还没有共同记忆"
                        : a.id === "expression"
                          ? "情绪很累、只想安静待着的时候"
                          : "需要快速做决定、没时间展开的时候"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="relations">不同关系，从哪张开始</h2>
        <ul>
          <li>
            <strong>情侣：</strong>从「晚安小问题」开始，低压力、每天都能用；想认真聊一次，用「如果可以再见一次」。
          </li>
          <li>
            <strong>朋友 / 挚友：</strong>「回到那年春天」适合久别重逢；「只属于我们的暗号」适合认识很多年的人。
          </li>
          <li>
            <strong>家人 / 亲子：</strong>「一起做顿饭」比直接问「你最近怎么样」更容易开口；「换你当大人」适合让孩子先说。
          </li>
          <li>
            <strong>室友 / 同事：</strong>「宿舍真心话」和「下班后的第一句话」都控制在十分钟内，不需要刻意准备。
          </li>
          <li>
            <strong>刚认识：</strong>「第一次见面的三分钟」有明确的时间边界，比连环提问更不尴尬。
          </li>
        </ul>
        <p>
          完整的卡片清单在 <Link href="/plaza">卡片广场</Link>
          ，可以按关系和类型筛选。
        </p>

        <h2 id="good-questions">怎么问出一个好问题</h2>
        <p>自己创建卡片时，有五条经验可以少走弯路：</p>
        <ol>
          <li>
            <strong>问具体的时刻，不问抽象的评价。</strong>「上一次你觉得自己被理解是什么时候」比「你觉得我懂你吗」好回答。
          </li>
          <li>
            <strong>一个问题只问一件事。</strong>「你最喜欢我哪一点，又最想我改什么」会让人不知道先答哪个。
          </li>
          <li>
            <strong>允许对方不答。</strong>在互动说明里写清楚「可以跳过」，反而更容易得到真实的回答。
          </li>
          <li>
            <strong>先给答案，再提问。</strong>自己先说一遍，对方才知道要说到多深。
          </li>
          <li>
            <strong>留一个可以结束的句子。</strong>比如「说完这句就睡」，让深聊不至于失控。
          </li>
        </ol>

        <h2 id="duo">两个人怎么用</h2>
        <p>
          在卡片详情页点「邀请朋友」会生成一个临时邀请码和链接。对方打开后进入双人页：上方是当前卡片，下方是轮流作答区。一个人提交后轮到另一个人，两边都答完可以换下一张。
        </p>
        <p>
          需要说明的是：当前版本的双人流程是一个本地演示——状态保存在你的浏览器里，不会真的推送给对方。它适合两个人坐在一起、共用一台设备时使用。
        </p>

        <h2 id="faq">常见问题</h2>
        {FAQS.map((f) => (
          <div key={f.q} className="faq-item">
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <div className="callout" style={{ marginTop: 32 }}>
          <p>
            准备好开始了吗？<Link href="/draw">抽一张卡</Link>，或者先看看{" "}
            <Link href="/plaza">大家在聊什么</Link>。
          </p>
        </div>

        <p className="muted" style={{ marginTop: 24, display: "flex", gap: 6, alignItems: "center" }}>
          <Icon name="clock" size={13} />
          本文最后更新于 2026-12-06，随卡片数量变化同步修订。
        </p>
      </article>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "首页", path: "/" },
            { name: "玩法指南", path: "/guide" },
          ]),
          faqJsonLd(FAQS),
          howToJsonLd(),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "关系互动卡怎么玩：完整玩法指南",
            description:
              "关系互动卡的完整玩法：选关系、抽卡、轮流回答、创建卡片，以及 10 个常见问题。",
            url: `${SITE.url}/guide`,
            datePublished: "2026-11-01",
            dateModified: "2026-12-06",
            inLanguage: "zh-CN",
            author: { "@type": "Organization", name: SITE.author },
            publisher: { "@id": `${SITE.url}/#organization` },
            mainEntityOfPage: `${SITE.url}/guide`,
          },
        ]}
      />
    </div>
  );
}
