"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { onStoreChange, store } from "@/lib/storage";

export function CardActions({ slug, title }: { slug: string; title: string }) {
  const [fav, setFav] = useState(false);
  const [done, setDone] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setFav(store.getFavorites().includes(slug));
    sync();
    return onStoreChange(sync);
  }, [slug]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1800);
    return () => window.clearTimeout(t);
  }, [toast]);

  function toggleFav() {
    const list = store.getFavorites();
    if (list.includes(slug)) {
      store.setFavorites(list.filter((s) => s !== slug));
      setToast("已取消收藏");
    } else {
      store.setFavorites([slug, ...list]);
      setToast("已收藏到「我的卡片」");
    }
  }

  async function copyLink() {
    const url = `${window.location.origin}/card/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setToast("卡片链接已复制");
    } catch {
      setToast("复制失败，请手动复制地址栏链接");
    }
  }

  return (
    <>
      <div className="detail-actions">
        <button
          type="button"
          className={done ? "btn btn-outline" : "btn btn-primary"}
          onClick={() => {
            setDone((v) => !v);
            setToast(done ? "已取消完成标记" : "已标记为完成互动");
          }}
          aria-pressed={done}
        >
          <Icon name="check" size={16} />
          {done ? "已完成互动" : "完成互动"}
        </button>

        <Link href="/draw" className="btn btn-ghost">
          跳过
        </Link>

        <Link href="/draw" className="btn btn-secondary">
          <Icon name="refresh" size={16} />
          再抽一次
        </Link>

        <button
          type="button"
          className="btn btn-ghost"
          onClick={toggleFav}
          aria-pressed={fav}
          aria-label={fav ? "取消收藏" : "收藏这张卡"}
        >
          <Icon name="heart" size={16} />
          {fav ? "已收藏" : "收藏"}
        </button>

        <Link href={`/invite?card=${slug}`} className="btn btn-ghost">
          <Icon name="people" size={16} />
          邀请朋友
        </Link>
      </div>

      <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
        <Link href="/plaza" className="detail-foot">
          返回卡片广场 →
        </Link>
        <button
          type="button"
          className="detail-foot"
          onClick={copyLink}
          style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }}
        >
          复制卡片链接
        </button>
      </div>

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
      <span className="sr-only">{title}</span>
    </>
  );
}
