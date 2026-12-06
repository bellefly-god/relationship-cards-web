"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CardTile } from "@/components/CardTile";
import { Icon } from "@/components/Icon";
import { CARDS, type Card } from "@/lib/cards";
import { onStoreChange, store } from "@/lib/storage";

const TABS = [
  { id: "all", label: "全部" },
  { id: "private", label: "私有" },
  { id: "public", label: "公开" },
  { id: "draft", label: "草稿" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function MyCardsClient() {
  const [mine, setMine] = useState<Card[]>([]);
  const [drafts, setDrafts] = useState<Card[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [tab, setTab] = useState<TabId>("all");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      setMine(store.getPublished());
      setDrafts(store.getDrafts());
      setFavorites(store.getFavorites());
    };
    sync();
    return onStoreChange(sync);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1900);
    return () => window.clearTimeout(t);
  }, [toast]);

  const list =
    tab === "draft"
      ? drafts
      : mine.filter(
          (c) =>
            tab === "all" ||
            (tab === "public" && (c.visibility ?? "public") === "public") ||
            (tab === "private" && c.visibility === "private"),
        );

  const favCards = favorites
    .map((s) => CARDS.find((c) => c.slug === s) ?? mine.find((c) => c.slug === s))
    .filter(Boolean) as Card[];

  function remove(slug: string, draft = false) {
    if (draft) {
      store.setDrafts(drafts.filter((c) => c.slug !== slug));
      setToast("草稿已删除");
    } else {
      store.setPublished(mine.filter((c) => c.slug !== slug));
      setToast("卡片已删除");
    }
  }

  function toggleVisibility(slug: string) {
    const next = mine.map((c) =>
      c.slug === slug
        ? { ...c, visibility: (c.visibility ?? "public") === "public" ? "private" : "public" }
        : c,
    );
    store.setPublished(next as Card[]);
    setToast("可见范围已更新");
  }

  function unfavorite(slug: string) {
    store.setFavorites(favorites.filter((s) => s !== slug));
    setToast("已取消收藏");
  }

  return (
    <div className="container">
      <header className="page-head">
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span className="eyebrow">MY COLLECTION</span>
            <h1>我的卡片</h1>
            <p className="lede" style={{ fontSize: 14 }}>
              把你写过的、想再读一遍的卡片，放在这里。
            </p>
          </div>
          <Link href="/create" className="btn btn-primary">
            <Icon name="plus" size={15} />
            创建卡片
          </Link>
        </div>
      </header>

      <div className="tag-row" style={{ marginBottom: 14 }}>
        <span className="tag">已创建 {mine.length} 张</span>
        <span className="tag">
          已公开 {mine.filter((c) => (c.visibility ?? "public") === "public").length} 张
        </span>
        <span className="tag">草稿 {drafts.length} 张</span>
        <span className="tag">收藏 {favorites.length} 张</span>
      </div>

      <div className="tag-row" role="tablist" aria-label="卡片筛选" style={{ marginBottom: 18 }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`tag ${tab === t.id ? "tag-selected" : ""}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
            {t.id === "draft" && drafts.length > 0 ? `（${drafts.length}）` : ""}
          </button>
        ))}
      </div>

      {list.length > 0 ? (
        <div className="card-grid">
          {list.map((card, i) => (
            <CardTile
              key={card.slug}
              card={card}
              priority={i < 3}
              href={`/my-card/${card.slug}`}
              manage={
                <>
                  <button
                    type="button"
                    onClick={() => {
                      if (tab === "draft") {
                        store.setPublished([card, ...store.getPublished()]);
                        store.setDrafts(drafts.filter((c) => c.slug !== card.slug));
                        setToast("草稿已发布");
                      } else {
                        toggleVisibility(card.slug);
                      }
                    }}
                    aria-label={tab === "draft" ? "发布草稿" : "切换可见范围"}
                  >
                    <Icon name={tab === "draft" ? "check" : "eye"} size={11} />
                    {tab === "draft"
                      ? "发布"
                      : (card.visibility ?? "public") === "public"
                        ? "设为私有"
                        : "设为公开"}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(card.slug, tab === "draft")}
                    aria-label="删除卡片"
                  >
                    <Icon name="trash" size={11} />
                    删除
                  </button>
                </>
              }
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <Icon name="cards" size={26} />
          <h2>{tab === "draft" ? "还没有草稿" : "这里还没有卡片"}</h2>
          <p>
            {tab === "draft"
              ? "在创建页点「保存草稿」，草稿会留在这里。"
              : "写下你的第一个问题，它会出现在这里，也可以被抽到。"}
          </p>
          <Link href="/create" className="btn btn-primary btn-sm">
            <Icon name="plus" size={14} />
            创建卡片
          </Link>
        </div>
      )}

      <p className="muted" style={{ marginTop: 14 }}>
        悬停卡片可切换可见范围或删除。卡片数据保存在你自己的浏览器里，不会上传。
      </p>

      <section className="section" style={{ marginTop: 34 }} aria-labelledby="fav-title">
        <div className="section-head">
          <div className="head-copy">
            <span className="eyebrow">SAVED</span>
            <h2 id="fav-title" style={{ fontSize: 24 }}>
              我收藏的
            </h2>
          </div>
          <Link href="/plaza" className="link-arrow">
            去广场找卡
            <Icon name="arrow" size={14} />
          </Link>
        </div>

        {favCards.length > 0 ? (
          <div className="card-grid">
            {favCards.map((card) => (
              <CardTile
                key={card.slug}
                card={card}
                href={
                  CARDS.some((c) => c.slug === card.slug)
                    ? `/card/${card.slug}`
                    : `/my-card/${card.slug}`
                }
                manage={
                  <button
                    type="button"
                    onClick={() => unfavorite(card.slug)}
                    aria-label="取消收藏"
                  >
                    <Icon name="heart" size={11} />
                    取消收藏
                  </button>
                }
              />
            ))}
          </div>
        ) : (
          <div className="empty">
            <Icon name="heart" size={26} />
            <h2>还没有收藏</h2>
            <p>在卡片详情页点「收藏」，喜欢的卡就会留在这里。</p>
          </div>
        )}
      </section>

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
