"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { CardCover } from "@/components/CardCover";
import { CardActions } from "@/app/card/[slug]/CardActions";
import type { Card } from "@/lib/cards";
import { activityMap, relationshipMap, TINT_CLASS } from "@/lib/relationships";
import { store } from "@/lib/storage";

export function LocalCard({ slug }: { slug: string }) {
  const [card, setCard] = useState<Card | null | undefined>(undefined);

  useEffect(() => {
    const found = [...store.getPublished(), ...store.getDrafts()].find(
      (c) => c.slug === slug,
    );
    setCard(found ?? null);
  }, [slug]);

  if (card === undefined) {
    return (
      <div className="container" style={{ padding: "60px 0" }}>
        <p className="muted">正在读取这张卡片…</p>
      </div>
    );
  }

  if (card === null) {
    return (
      <div className="container">
        <div className="empty" style={{ marginBlock: 60 }}>
          <Icon name="cards" size={26} />
          <h1 style={{ fontSize: 22 }}>这张卡片不在本机</h1>
          <p>
            自己创建的卡片只保存在当前浏览器里。换设备或清除浏览器数据后，就无法再打开它了。
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <Link href="/cards" className="btn btn-outline btn-sm">
              回到我的卡片
            </Link>
            <Link href="/create" className="btn btn-primary btn-sm">
              重新创建
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const rel = relationshipMap[card.relationship];
  const act = activityMap[card.activity];

  return (
    <div className="container">
      <div className="detail-page">
        <span className="eyebrow">MY CARD / 本机卡片</span>
        <p
          className="serif"
          style={{ fontSize: 26, fontWeight: 700, color: "var(--text-primary)" }}
        >
          你写的这张卡
        </p>

        <article className="detail-card">
          <div className="detail-top">
            <div className="tag-row">
              <span className={`tag ${TINT_CLASS[rel.tint]}`}>{rel.name}</span>
              <span className="tag">{act.name}</span>
              <span className="tag">{card.visibility === "private" ? "私有" : "公开"}</span>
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
              <Icon name="clock" size={13} />
              {card.date}
            </span>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href={`/create?edit=${card.slug}`} className="btn btn-secondary btn-sm">
              <Icon name="edit" size={14} />
              编辑这张卡
            </Link>
            <Link href="/cards" className="btn btn-ghost btn-sm">
              回到我的卡片
            </Link>
          </div>
        </article>

        <CardActions slug={card.slug} title={card.title} />
      </div>
    </div>
  );
}
