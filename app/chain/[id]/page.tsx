import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CardTile } from "@/components/CardTile";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { chainCardsOf } from "@/lib/cards";
import { CHAINS, chainById } from "@/lib/chains";
import { relationshipMap, TINT_CLASS } from "@/lib/relationships";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return CHAINS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const chain = chainById(id);
  if (!chain) return { title: "系列不存在" };
  const cards = chainCardsOf(chain.steps);
  return buildMetadata({
    title: `${chain.name} · 追问系列（${cards.length} 张卡）`,
    description: `${chain.blurb} 这一组共 ${cards.length} 张卡：${cards
      .map((c) => c.title)
      .join("、")}。不强制顺序，可以只问其中一张。`,
    path: `/chain/${chain.id}`,
    keywords: [chain.name, "追问系列", "深度聊天话题", "关系互动卡"],
    type: "article",
    publishedTime: "2026-12-06T08:00:00+08:00",
    modifiedTime: "2026-12-06T08:00:00+08:00",
  });
}

export default async function ChainPage({ params }: Params) {
  const { id } = await params;
  const chain = chainById(id);
  if (!chain) notFound();

  const cards = chainCardsOf(chain.steps);
  const rel = relationshipMap[chain.relationship];
  const first = cards[0];

  return (
    <>
      <div className="container">
        <nav aria-label="面包屑" className="eyebrow" style={{ paddingTop: 18 }}>
          <Link href="/">首页</Link>
          <span aria-hidden="true">/</span>
          <Link href="/chains">追问系列</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{chain.name}</span>
        </nav>

        <header className="chain-hero">
          <span className="eyebrow">{chain.en} / SERIES</span>
          <h1>{chain.name}</h1>
          <p className="lede" style={{ maxWidth: 680 }}>
            {chain.blurb}
          </p>
          <div className="chain-hero-meta">
            <span className={`tag ${TINT_CLASS[rel.tint]}`}>{rel.name}</span>
            <span className="tag">{cards.length} 张 · 有先后</span>
            <span className="muted" style={{ fontSize: 12 }}>
              不强制按顺序，可以只问其中一张
            </span>
          </div>
          {first && (
            <Link href={`/card/${first.slug}`} className="btn btn-primary">
              <Icon name="spark" size={15} />
              从第一张开始
            </Link>
          )}
        </header>

        <section className="section" aria-labelledby="chain-steps">
          <div className="section-head">
            <div className="head-copy">
              <span className="eyebrow">THE THREE QUESTIONS</span>
              <h2 id="chain-steps">这一组的 {cards.length} 张</h2>
            </div>
          </div>

          <ol className="chain-list">
            {cards.map((card, i) => (
              <li key={card.slug} className="chain-item">
                <div className="chain-item-head">
                  <span className="chain-item-no">第 {i + 1} 张</span>
                  {i > 0 && <span className="chain-item-link">接着上一张的回答问</span>}
                </div>
                <div className="card-grid" style={{ gridTemplateColumns: "minmax(0, 1fr)" }}>
                  <CardTile card={card} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section" style={{ maxWidth: 820, marginInline: "auto" }}>
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>聊不下去了怎么办</h2>
          <p style={{ fontSize: 14, lineHeight: 1.9, color: "var(--text-secondary)" }}>
            系列只是把问题排了个顺序，不是考试。任何一张都可以说「这个先跳过」，
            也可以从第二张直接开始。想换个方向，回
            <Link href="/chains" style={{ color: "var(--brand-error)", textDecoration: "underline" }}>
              追问系列
            </Link>
            看看别的组，或者去
            <Link href="/plaza" style={{ color: "var(--brand-error)", textDecoration: "underline" }}>
              卡片广场
            </Link>
            按关系筛选。
          </p>
        </section>
      </div>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "首页", path: "/" },
            { name: "追问系列", path: "/chains" },
            { name: chain.name, path: `/chain/${chain.id}` },
          ]),
          itemListJsonLd(
            chain.name,
            cards.map((c) => ({ name: c.title, path: `/card/${c.slug}` })),
          ),
        ]}
      />
    </>
  );
}
