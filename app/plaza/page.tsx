import type { Metadata } from "next";
import Link from "next/link";
import { PlazaClient } from "./PlazaClient";
import { JsonLd } from "@/components/JsonLd";
import { CARDS } from "@/lib/cards";
import { ACTIVITIES, RELATIONSHIPS } from "@/lib/relationships";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `卡片广场 · ${CARDS.length} 张公开关系话题卡`,
  description:
    `浏览全部 ${CARDS.length} 张公开关系话题卡：情侣、夫妻、朋友、家人、室友、同事等 ${RELATIONSHIPS.length} 种关系，问答、默契、挑战、回忆、表达、选择 ${ACTIVITIES.length} 种互动类型。按关系筛选，或搜索关键词找到今天想聊的问题。`,
  path: "/plaza",
  keywords: ["卡片广场", "关系话题卡", "情侣问题", "朋友话题", "聊天卡片"],
});

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function PlazaPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const initial = {
    q: str(sp.q),
    relationship: str(sp.relationship) || "all",
    activity: str(sp.activity) || "all",
    sort: str(sp.sort) || "recommend",
    page: Math.max(1, Number(str(sp.page)) || 1),
  };

  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">THE CARD PLAZA / COMMUNITY</span>
        <h1>卡片广场</h1>
        <p className="lede" style={{ fontSize: 14 }}>
          在这里遇见其他人留下的好问题。
        </p>
      </header>

      <PlazaClient cards={CARDS} initial={initial} />

      <section className="section" style={{ marginTop: 40 }} aria-labelledby="browse-by">
        <h2 id="browse-by" style={{ fontSize: 22, marginBottom: 12 }}>
          按关系浏览
        </h2>
        <div className="tag-row" style={{ marginBottom: 22 }}>
          {RELATIONSHIPS.map((r) => (
            <Link key={r.id} href={`/plaza?relationship=${r.id}`} className="tag">
              {r.name}
            </Link>
          ))}
        </div>
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>按互动类型浏览</h2>
        <div className="tag-row">
          {ACTIVITIES.map((a) => (
            <Link key={a.id} href={`/plaza?activity=${a.id}`} className="tag">
              {a.name}
            </Link>
          ))}
        </div>
        <p className="muted" style={{ marginTop: 20, maxWidth: "62em" }}>
          卡片广场里的每一张卡都来自真实的相处场景：睡前的一句小问题、久别重逢的下午、宿舍熄灯前的十分钟。
          选中一张，和对方轮流回答；也可以
          <Link href="/create" style={{ color: "var(--brand-error)", textDecoration: "underline", textUnderlineOffset: 3 }}>
            写下自己的问题
          </Link>
          ，发布后会出现在这里。
        </p>
      </section>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "首页", path: "/" },
            { name: "卡片广场", path: "/plaza" },
          ]),
          itemListJsonLd(
            "全部关系话题卡片",
            CARDS.map((c) => ({ name: c.title, path: `/card/${c.slug}` })),
          ),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "卡片广场",
            url: "https://relationship-cards-web.vercel.app/plaza",
            description: `${CARDS.length} 张公开关系话题卡，覆盖 ${RELATIONSHIPS.length} 种关系与 ${ACTIVITIES.length} 种互动类型。`,
            inLanguage: "zh-CN",
            isPartOf: { "@id": "https://relationship-cards-web.vercel.app/#website" },
          },
        ]}
      />
    </div>
  );
}
