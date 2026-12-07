import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CARDS } from "@/lib/cards";
import { RELATIONSHIPS } from "@/lib/relationships";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "关于关系互动卡 · 我们为什么做这套卡片",
  description:
    `关系互动卡是一个独立的中文关系话题卡项目：${CARDS.length} 张公开卡片、${RELATIONSHIPS.length} 种关系、不注册、不保存回答。这里说明我们的设计原则、数据政策和联系方式。`,
  path: "/about",
  keywords: ["关于关系互动卡", "关系卡片项目", "话题卡设计"],
});

export default function AboutPage() {
  return (
    <div className="container">
      <article className="prose-page">
        <nav aria-label="面包屑" className="eyebrow" style={{ marginBottom: 14 }}>
          <Link href="/">首页</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">关于我们</span>
        </nav>

        <h1>关于关系互动卡</h1>
        <p className="updated">更新于 2026-12-06</p>

        <p>
          关系互动卡是一个独立的中文关系话题卡项目。我们做它的原因很简单：很多关系不是缺少爱，而是缺少一个可以好好说话的场景。日常对话被工作和琐事填满，真正想问的那句话，往往等到「合适的时机」——而那个时机很少自己出现。
        </p>
        <p>
          所以我们把「合适的时机」做成了一张卡：一个问题、一段怎么聊的说明、十分钟。抽到就开始，不用准备，也不用担心问得太重。
        </p>

        <h2>现在有什么</h2>
        <ul>
          <li>{CARDS.length} 张公开卡片，每张包含一个问题、互动说明和追问句。</li>
          <li>
            {RELATIONSHIPS.length} 种关系：{RELATIONSHIPS.map((r) => r.name).join("、")}。
          </li>
          <li>6 种互动类型：问答、默契、挑战、回忆、表达、选择。</li>
          <li>随机抽卡、按关系与类型筛选、自定义创建、收藏与草稿、双人轮流回答。</li>
        </ul>

        <h2>三条设计原则</h2>
        <h3>一、卡片是开场，不是考试</h3>
        <p>
          每张卡都允许跳过。互动说明里会写清楚谁先说、能不能打断、要不要交换。我们不设评分，也不判断谁答得更好——答案没有对错，只有是否真实。
        </p>
        <h3>二、不做永久空间</h3>
        <p>
          这里没有关系主页、没有房间管理、没有「你们的第 108 天」。双人互动是临时的，结束就结束。关系不需要被一个产品持续计量。
        </p>
        <h3>三、默认不收集</h3>
        <p>
          没有账号系统，没有后端数据库。回答只存在于当前页面；收藏、草稿和个人资料存在浏览器的 localStorage 里，清除浏览器数据就会消失。我们不保存聊天记录，也不做用户画像。
        </p>

        <h2>内容是怎么来的</h2>
        <p>
          卡片由编辑团队根据真实相处场景撰写，并经过两轮测试：先由两个人实际玩一遍，检查问题是否过于抽象、说明是否清楚、有没有让人不舒服的预设；再根据反馈改写或下架。作者署名保留在每张卡片上。
        </p>
        <p>
          我们也接受投稿。如果你有一个用过、并且真的聊起来的问题，欢迎通过邮件发给我们。
        </p>

        <h2>我们不做的事</h2>
        <ul>
          <li>不做心理测评，不给关系打分，不预测「你们的匹配度」。</li>
          <li>不提供情感咨询或危机干预。如果你正处在困境中，请联系专业的心理支持服务。</li>
          <li>不把卡片内容做成付费墙，也不在抽卡流程里插入广告。</li>
        </ul>

        <h2>联系</h2>
        <p>
          反馈、投稿或合作：<a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          。我们会读每一封邮件，但不一定每封都回复。
        </p>
        <p>
          数据与隐私的细节，见 <Link href="/privacy">隐私说明</Link>。
        </p>
      </article>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "首页", path: "/" },
            { name: "关于我们", path: "/about" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "关于关系互动卡",
            url: `${SITE.url}/about`,
            inLanguage: "zh-CN",
            mainEntity: { "@id": `${SITE.url}/#organization` },
          },
        ]}
      />
    </div>
  );
}
