import Link from "next/link";
import type { ReactNode } from "react";
import {
  coverSrc,
  coverSrcSet,
  COVER_ALT,
  type Card,
} from "@/lib/cards";
import { activityMap, relationshipMap, TINT_CLASS } from "@/lib/relationships";
import { Icon } from "./Icon";

type Props = {
  card: Card;
  priority?: boolean;
  manage?: ReactNode;
  href?: string;
};

export function CardTile({ card, priority = false, manage, href }: Props) {
  const rel = relationshipMap[card.relationship];
  const act = activityMap[card.activity];
  const popular = card.likes >= 1500;
  const target = href ?? `/card/${card.slug}`;

  return (
    <article className="card-tile">
      <div className="card-cover">
        <Link href={target} aria-label={`${card.title}：${card.summary}`}>
          <img
            src={coverSrc(card.cover)}
            srcSet={coverSrcSet(card.cover)}
            sizes="(max-width: 700px) 92vw, (max-width: 900px) 46vw, 424px"
            width={1200}
            height={800}
            alt={`${card.title} 卡片封面。${COVER_ALT[card.cover] ?? ""}`}
            loading={priority ? "eager" : "lazy"}
            decoding={priority ? "sync" : "async"}
            fetchPriority={priority ? "high" : "auto"}
          />
        </Link>
        {popular && (
          <span className="cover-badge">
            <Icon name="spark" size={11} />
            人气
          </span>
        )}
        {manage && <div className="card-manage">{manage}</div>}
      </div>

      <div className="card-body">
        <Link href={target}>
          <h3 className="card-title">{card.title}</h3>
        </Link>
        <p className="card-summary">{card.summary}</p>
        <div className="card-meta">
          <div className="tag-row">
            <span className={`tag ${TINT_CLASS[rel.tint]}`}>{rel.name}</span>
            <span className="tag">{act.name}</span>
          </div>
          <span className="card-likes">
            <Icon name="heart" size={12} />
            {card.likes.toLocaleString("zh-CN")}
          </span>
        </div>
      </div>
    </article>
  );
}
