import Link from "next/link";
import type { Metadata } from "next";
import { CardTile } from "@/components/CardTile";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { featuredCards, CARDS } from "@/lib/cards";
import { ACTIVITIES, RELATIONSHIPS, TINT_CLASS } from "@/lib/relationships";
import { buildMetadata, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "关系互动卡 · 免费中文关系话题卡｜抽一张卡，靠近一点点",
  description:
    `关系互动卡是免费的中文关系话题卡工具：${CARDS.length} 张公开卡片，覆盖情侣、夫妻、朋友、家人、室友、同事等 ${RELATIONSHIPS.length} 种关系。抽一张卡，和对方轮流回答，为平常的一天多留一点温度。`,
  path: "/",
  keywords: [
    "关系互动卡",
    "关系话题卡",
    "情侣聊天话题",
    "朋友聊天话题",
    "破冰问题",
    "双人问答",
    "免费话题卡",
  ],
});

const benefits = [
  { icon: "spark", title: "简单开始", desc: "选好关系，即刻抽卡。" },
  { icon: "people", title: "有来有往", desc: "轮流分享，把想法讲给对方听。" },
  { icon: "edit", title: "写下自己的问题", desc: "让独一无二的话题留在卡片里。" },
];

export default function HomePage() {
  const top = featuredCards;

  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/lakeside.webp"
        imageSrcSet="/images/lakeside-900.webp 900w, /images/lakeside-1200.webp 1200w, /images/lakeside.webp 1800w"
        imageSizes="(max-width: 700px) 92vw, 720px"
        fetchPriority="high"
      />
      <div className="container">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow">关系互动卡 / EST. 2026</span>
            <h1 id="hero-title">
              抽一张卡，
              <br />
              靠近一点点。
            </h1>
            <p className="hero-lede">
              走进湖边小屋，打开一张卡。用一个问题、一次挑战或一段回忆，为平常的一天多留一点温度。
            </p>
            <div className="hero-actions">
              <Link href="/draw" className="btn btn-primary btn-lg">
                <Icon name="gacha" size={17} />
                开始抽卡
              </Link>
              <Link href="/invite" className="btn btn-secondary btn-lg">
                <Icon name="people" size={17} />
                双人一起玩
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <img
              src="/images/lakeside.webp"
              srcSet="/images/lakeside-900.webp 900w, /images/lakeside-1200.webp 1200w, /images/lakeside.webp 1800w"
              sizes="(max-width: 700px) 92vw, 720px"
              width={1800}
              height={1012}
              alt="水彩插画：湖边的木屋、挂着的紫色丝带与装满彩球的扭蛋机，一只猫趴在旁边打盹"
              fetchPriority="high"
              decoding="sync"
            />
          </div>
        </section>

        <section className="section" aria-labelledby="play-title">
          <span className="eyebrow">01 / 两种玩法</span>
          <h2 id="play-title" className="sr-only">
            两种玩法
          </h2>
          <div className="play-grid">
            <Link href="/draw" className="play-card tint-cream">
              <span className="thumb">
                <img
                  src="/images/qna-600.webp"
                  srcSet="/images/qna-600.webp 600w, /images/qna.webp 1200w"
                  sizes="164px"
                  width={1200}
                  height={800}
                  alt="水彩插画：樱花树下笑着的两个人"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="play-copy">
                <h3>公开随机抽卡</h3>
                <p>从广场找一张随机卡，不用提前准备。</p>
              </span>
              <Icon name="arrow" size={18} className="go" />
            </Link>

            <Link href="/invite" className="play-card tint-green">
              <span className="thumb">
                <img
                  src="/images/memory-600.webp"
                  srcSet="/images/memory-600.webp 600w, /images/memory.webp 1200w"
                  sizes="164px"
                  width={1200}
                  height={800}
                  alt="水彩插画：春天里并肩散步的两个人"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="play-copy">
                <h3>双人一起玩</h3>
                <p>发一个邀请，轮流回答同一个问题。</p>
              </span>
              <Icon name="arrow" size={18} className="go" />
            </Link>
          </div>
        </section>

        <section className="section" aria-labelledby="relation-title">
          <div className="section-head">
            <div className="head-copy">
              <span className="eyebrow">你想和谁聊？</span>
              <h2 id="relation-title">从一段关系开始</h2>
            </div>
            <Link href="/plaza" className="link-arrow">
              查看全部
              <Icon name="arrow" size={14} />
            </Link>
          </div>
          <div className="relation-grid">
            {RELATIONSHIPS.slice(0, 6).map((r) => (
              <Link
                key={r.id}
                href={`/plaza?relationship=${r.id}`}
                className="relation-card"
              >
                <span className={`glyph ${TINT_CLASS[r.tint]}`}>
                  <Icon name={r.icon} size={22} />
                </span>
                <span>{r.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="popular-title">
          <div className="section-head section-head-center">
            <div className="head-copy">
              <span className="eyebrow">02 / FROM THE COMMUNITY</span>
              <h2 id="popular-title">热门推荐</h2>
            </div>
            <Link href="/plaza" className="link-arrow">
              去卡片广场
              <Icon name="arrow" size={14} />
            </Link>
          </div>
          <div className="card-grid">
            {top.map((card, i) => (
              <CardTile key={card.slug} card={card} priority={i < 3} />
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="benefit-title">
          <span className="eyebrow">03 / 让关系多一个开场</span>
          <h2 id="benefit-title" className="sr-only">
            为什么用卡片聊天
          </h2>
          <div className="benefit-grid">
            {benefits.map((b) => (
              <div key={b.title} className="benefit">
                <span className="badge">
                  <Icon name={b.icon} size={20} />
                </span>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="what-is">
          <div className="answer-box">
            <div>
              <h2 id="what-is">关系互动卡是什么？</h2>
              <p>
                关系互动卡是一个免费的中文关系话题卡工具。它把「不知道聊什么」变成一次有结构的对话：你先选择关系（情侣、朋友、家人、室友、同事等
                {RELATIONSHIPS.length} 种），再选择互动类型（问答、默契、挑战、回忆、表达、选择），系统随机给出一张卡片，上面有一个问题和一段互动说明。两个人轮流回答，听完对方再交换。
              </p>
              <p style={{ marginTop: 10 }}>
                不需要注册，不保存聊天记录，也不建立永久关系空间。收藏、草稿和个人资料只存在你自己的浏览器里。
                想先看怎么玩，可以读
                <Link
                  href="/guide"
                  style={{ color: "var(--brand-error)", textDecoration: "underline", textUnderlineOffset: 3 }}
                >
                  玩法指南
                </Link>
                。
              </p>
            </div>
            <div className="answer-facts">
              <span>
                <b>{CARDS.length}</b> 张公开卡片
              </span>
              <span>
                <b>{RELATIONSHIPS.length}</b> 种关系
              </span>
              <span>
                <b>6</b> 种互动类型
              </span>
              <span>
                <b>免费</b>，无需注册
              </span>
              <span>
                更新于 <b>2026-12-06</b>
              </span>
            </div>
          </div>
        </section>
      </div>

      <JsonLd
        data={[
          itemListJsonLd(
            "热门关系话题卡片",
            top.map((c) => ({ name: c.title, path: `/card/${c.slug}` })),
          ),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "关系互动卡",
            url: "https://relationship-cards-web.vercel.app/",
            description:
              `免费的中文关系话题卡工具，提供 ${CARDS.length} 张公开卡片，覆盖 ${RELATIONSHIPS.length} 种关系与 ${ACTIVITIES.length} 种互动类型。`,
            inLanguage: "zh-CN",
            isPartOf: { "@id": "https://relationship-cards-web.vercel.app/#website" },
            about: { "@type": "Thing", name: "关系话题卡片" },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: CARDS.length,
              name: "全部关系卡片",
            },
          },
        ]}
      />
    </>
  );
}
