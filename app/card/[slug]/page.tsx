import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CardActions } from "./CardActions";
import { CardCover } from "@/components/CardCover";
import { ChainNext } from "@/components/ChainNext";
import { CardTile } from "@/components/CardTile";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CARDS, cardBySlug } from "@/lib/cards";
import { activityMap, relationshipMap, TINT_CLASS } from "@/lib/relationships";
import { chainOf, chainSiblingSlugs } from "@/lib/chains";
import { buildMetadata, breadcrumbJsonLd, creativeWorkJsonLd } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CARDS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const card = cardBySlug(slug);
  if (!card) return { title: "卡片不存在" };
  const rel = relationshipMap[card.relationship];
  const act = activityMap[card.activity];

  return buildMetadata({
    title: `${card.title} · ${rel.name}${act.name}话题卡`,
    description: `${card.question} 一张适合${rel.name}的${act.name}卡片，来自关系互动卡。${card.instruction}`,
    path: `/card/${card.slug}`,
    image: `/images/${card.cover}.webp`,
    type: "article",
    keywords: [
      card.title,
      `${rel.name}话题`,
      `${act.name}问题`,
      "关系互动卡",
      "聊天话题",
    ],
    publishedTime: `${card.date}T08:00:00+08:00`,
    modifiedTime: `${card.date}T08:00:00+08:00`,
  });
}

export default async function CardPage({ params }: Params) {
  const { slug } = await params;
  const card = cardBySlug(slug);
  if (!card) notFound();

  const rel = relationshipMap[card.relationship];
  const act = activityMap[card.activity];
  const related = CARDS.filter(
    (c) => c.slug !== card.slug && c.relationship === card.relationship,
  ).slice(0, 3);
  const fallback = CARDS.filter((c) => c.slug !== card.slug).slice(0, 3);
  const suggestions = related.length >= 2 ? related : fallback;

  const chainInfo = chainOf(card);
  const chainSteps = chainInfo
    ? chainSiblingSlugs(card)
        .map((slug) => {
          const c = cardBySlug(slug);
          if (!c) return null;
          return {
            slug: c.slug,
            title: c.title,
            summary: c.summary,
            step: chainInfo.chain.steps.indexOf(c.slug) + 1,
          };
        })
        .filter(Boolean) as { slug: string; title: string; summary: string; step: number }[]
    : [];

  return (
    <>
      <div className="container">
        <nav aria-label="面包屑" className="eyebrow" style={{ paddingTop: 18 }}>
          <Link href="/">首页</Link>
          <span aria-hidden="true">/</span>
          <Link href="/plaza">卡片广场</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{card.title}</span>
        </nav>

        <div className="detail-page">
          <span className="eyebrow">THE LAKESIDE COLLECTION / 今日抽到</span>
          <p
            className="serif"
            style={{ fontSize: 26, fontWeight: 700, color: "var(--text-primary)" }}
          >
            这张卡，送给你们
          </p>

          <article className="detail-card">
            <div className="detail-top">
              <div className="tag-row">
                <span className={`tag ${TINT_CLASS[rel.tint]}`}>{rel.name}</span>
                <span className="tag">{act.name}</span>
              </div>
              <span className="detail-no">CARD / {card.number}</span>
            </div>

            <div className="detail-art">
              <CardCover
                card={card}
                relationship={card.relationship}
                activity={card.activity}
                relName={rel.name}
                priority
                label="none"
              />
            </div>

            <span className="eyebrow">A QUESTION FOR TWO · 给彼此的问题</span>
            <h1>{card.title}</h1>
            <p className="detail-question">{card.question}</p>

            <div className="instruction">
              <b>互动说明</b>
              <p>{card.instruction}</p>
            </div>

            <div className="author-row">
              <span className="author">
                <img src="/images/avatar.webp" width={52} height={52} alt="" />
                由 {card.author} 创作
              </span>
              <span className="card-likes">
                <Icon name="heart" size={13} />
                {card.likes.toLocaleString("zh-CN")}
              </span>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/duo" className="btn btn-secondary btn-sm">
                <Icon name="spark" size={14} />
                尝试互动
              </Link>
              <Link href={`/invite?card=${card.slug}`} className="btn btn-ghost btn-sm">
                邀请对方一起
              </Link>
            </div>
          </article>

          <CardActions slug={card.slug} title={card.title} />
        </div>

        {chainInfo && chainSteps.length > 0 && (
          <ChainNext
            chainId={chainInfo.chain.id}
            chainName={chainInfo.chain.name}
            currentStep={chainInfo.index + 1}
            total={chainInfo.total}
            siblings={chainSteps}
          />
        )}

        <section className="section" aria-labelledby="how-to-use" style={{ maxWidth: 820, marginInline: "auto" }}>
          <h2 id="how-to-use" style={{ fontSize: 24, marginBottom: 10 }}>
            这张卡怎么用
          </h2>
          <p className="lede" style={{ fontSize: 14 }}>
            这是一个{act.name}类的{rel.name}话题。{act.blurb}
            {card.scene}
          </p>
          <h3 style={{ fontSize: 16, marginTop: 18, marginBottom: 6 }}>可以这样开始</h3>
          <ol style={{ paddingLeft: 22, color: "var(--text-body)", fontSize: 14, lineHeight: 1.9 }}>
            <li style={{ listStyle: "decimal" }}>把问题原样读一遍，不要先解释你的答案。</li>
            <li style={{ listStyle: "decimal" }}>一个人先答，另一个人只听，中间不打断。</li>
            <li style={{ listStyle: "decimal" }}>交换之前，可以先追问一句：「{card.followUp}」</li>
          </ol>
          <h3 style={{ fontSize: 16, marginTop: 18, marginBottom: 6 }}>如果聊不下去</h3>
          <p style={{ fontSize: 14, lineHeight: 1.9, color: "var(--text-secondary)" }}>
            允许跳过。卡片是开场，不是考试；不想答的部分可以说「这个下次再讲」。想换一张，回到
            <Link href="/draw" style={{ color: "var(--brand-error)", textDecoration: "underline" }}>
              抽卡页
            </Link>
            重新抽，或者到
            <Link href="/plaza" style={{ color: "var(--brand-error)", textDecoration: "underline" }}>
              卡片广场
            </Link>
            按关系筛选。
          </p>
        </section>

        <section className="section" aria-labelledby="related">
          <div className="section-head">
            <div className="head-copy">
              <span className="eyebrow">KEEP TALKING</span>
              <h2 id="related">再读几张</h2>
            </div>
            <Link href={`/plaza?relationship=${rel.id}`} className="link-arrow">
              更多{rel.name}卡片
              <Icon name="arrow" size={14} />
            </Link>
          </div>
          <div className="card-grid">
            {suggestions.map((c) => (
              <CardTile key={c.slug} card={c} />
            ))}
          </div>
        </section>
      </div>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "首页", path: "/" },
            { name: "卡片广场", path: "/plaza" },
            { name: card.title, path: `/card/${card.slug}` },
          ]),
          creativeWorkJsonLd({
            title: card.title,
            description: card.summary,
            path: `/card/${card.slug}`,
            image: `/images/${card.cover}.webp`,
            datePublished: card.date,
            author: card.author,
            keywords: [rel.name, act.name, "关系互动卡", "聊天话题"],
            likes: card.likes,
          }),
        ]}
      />
    </>
  );
}
