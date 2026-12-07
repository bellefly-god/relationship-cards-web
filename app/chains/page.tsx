import type { Metadata } from "next";
import Link from "next/link";
import { CardTile } from "@/components/CardTile";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { chainCardsOf } from "@/lib/cards";
import { CHAINS } from "@/lib/chains";
import { relationshipMap } from "@/lib/relationships";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "追问系列 · 顺着一个问题往下问（6 组话题链）",
  description:
    "关系互动卡的追问系列：今天的情绪、最近的距离、家里的沉默、一年后的我们、没说出口的谢谢、第一次见面。每组 3 张卡，后一张接着前一张的回答往下问，不强制顺序，可以只问其中一张。",
  path: "/chains",
  keywords: ["追问系列", "话题链", "连续追问", "深度聊天话题", "关系互动卡"],
  type: "article",
  publishedTime: "2026-12-06T08:00:00+08:00",
  modifiedTime: "2026-12-06T08:00:00+08:00",
});

export default function ChainsPage() {
  return (
    <>
      <div className="container">
        <nav aria-label="面包屑" className="eyebrow" style={{ paddingTop: 18 }}>
          <Link href="/">首页</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">追问系列</span>
        </nav>

        <header className="section-head" style={{ marginTop: 18 }}>
          <div className="head-copy">
            <span className="eyebrow">SERIES / 追问系列</span>
            <h1>顺着一个问题，往下问三层</h1>
            <p className="lede" style={{ maxWidth: 720 }}>
              单张卡是开场，系列是往下走的路。每一组 3 张，后一张接着前一张的回答问。
              不要求按顺序，也不用一次问完——觉得哪张合适，就从哪张开始。
            </p>
          </div>
        </header>

        <div className="chain-grid">
          {CHAINS.map((chain) => {
            const cards = chainCardsOf(chain.steps);
            const rel = relationshipMap[chain.relationship];
            return (
              <article key={chain.id} className="chain-card">
                <span className="eyebrow">{chain.en}</span>
                <h2>
                  <Link href={`/chain/${chain.id}`}>{chain.name}</Link>
                </h2>
                <p className="chain-card-blurb">{chain.blurb}</p>
                <ol className="chain-card-steps">
                  {cards.map((c, i) => (
                    <li key={c.slug}>
                      <span className="step-no">{i + 1}</span>
                      <Link href={`/card/${c.slug}`}>{c.title}</Link>
                    </li>
                  ))}
                </ol>
                <div className="chain-card-foot">
                  <span className="tag">{rel.name}</span>
                  <Link href={`/chain/${chain.id}`} className="link-arrow">
                    进入系列
                    <Icon name="arrow" size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <section className="section" style={{ maxWidth: 820, marginInline: "auto" }}>
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>怎么用这一组卡</h2>
          <ol style={{ paddingLeft: 22, color: "var(--text-body)", fontSize: 14, lineHeight: 1.95 }}>
            <li style={{ listStyle: "decimal" }}>先问第一张，等对方说完，不打断。</li>
            <li style={{ listStyle: "decimal" }}>
              第二张接着对方的回答问，不要跳回自己准备好的答案。
            </li>
            <li style={{ listStyle: "decimal" }}>
              聊到不想聊的地方就停，说一句「这个下次再讲」，换一张别的。
            </li>
          </ol>
          <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 12 }}>
            也可以只抽其中一张。系列不是流程，是备选。
          </p>
        </section>

        <section className="section" aria-labelledby="chain-sample">
          <div className="section-head">
            <div className="head-copy">
              <span className="eyebrow">FROM THE FIRST SERIES</span>
              <h2 id="chain-sample">先看看「今天的情绪」</h2>
            </div>
            <Link href="/chain/mood" className="link-arrow">
              进入系列
              <Icon name="arrow" size={14} />
            </Link>
          </div>
          <div className="card-grid">
            {chainCardsOf(CHAINS[0].steps).map((c) => (
              <CardTile key={c.slug} card={c} />
            ))}
          </div>
        </section>
      </div>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "首页", path: "/" },
            { name: "追问系列", path: "/chains" },
          ]),
          itemListJsonLd(
            "关系互动卡 · 追问系列",
            CHAINS.map((c) => ({ name: c.name, path: `/chain/${c.id}` })),
          ),
        ]}
      />
    </>
  );
}
