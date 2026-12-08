"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { CardCover } from "@/components/CardCover";
import { CARDS, type Card } from "@/lib/cards";
import { relationshipMap } from "@/lib/relationships";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeCode() {
  return Array.from({ length: 6 }, () =>
    ALPHABET[Math.floor(Math.random() * ALPHABET.length)],
  ).join("");
}

export function InviteClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const slug = searchParams.get("card") ?? "";
  const [code, setCode] = useState("H72KPQ");
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const card: Card = CARDS.find((c) => c.slug === slug) ?? CARDS[0];

  useEffect(() => {
    setCode(makeCode());
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1900);
    return () => window.clearTimeout(t);
  }, [toast]);

  async function copy() {
    const url = `${window.location.origin}/duo?code=${code}&card=${card.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setToast("邀请链接已复制，发给对方就能开始");
    } catch {
      setToast("复制失败，请手动复制地址栏链接");
    }
  }

  return (
    <div className="container">
      <div className="detail-page" style={{ paddingBlock: "40px 70px" }}>
        <span className="eyebrow">TOGETHER / 临时互动</span>
        <h1 style={{ fontSize: 32, textAlign: "center" }}>邀请朋友一起玩</h1>

        <div className="detail-card" style={{ alignItems: "center", textAlign: "center" }}>
          <div className="detail-art" style={{ width: "100%" }}>
            <CardCover
              card={card}
              relationship={card.relationship}
              activity={card.activity}
              relName={relationshipMap[card.relationship].name}
              priority
              label="none"
            />
          </div>
          <span className="eyebrow">本次要聊的卡片</span>
          <h2 style={{ fontSize: 24 }}>{card.title}</h2>
          <p className="muted" style={{ fontSize: 13 }}>{card.question}</p>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 16px",
              borderRadius: 8,
              background: "var(--bg-secondary)",
              border: "1px dashed var(--border-strong)",
              fontVariantNumeric: "tabular-nums",
              letterSpacing: "0.16em",
              fontSize: 16,
              color: "var(--text-primary)",
            }}
          >
            <Icon name="people" size={16} />
            邀请码 · {code}
          </div>

          <p className="muted" style={{ fontSize: 12.5, maxWidth: "34em" }}>
            邀请只用于本次互动，结束后不保存任何回答。对方打开链接，就能和你轮流回答同一个问题。
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
            <button type="button" className="btn btn-primary" onClick={copy}>
              <Icon name="link" size={16} />
              {copied ? "已复制链接" : "复制邀请链接"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => router.push(`/duo?code=${code}&card=${card.slug}`)}
            >
              模拟朋友加入
            </button>
          </div>

          <Link href="/" className="link-arrow">
            <Icon name="left" size={14} />
            回到首页
          </Link>
        </div>

        <p className="muted" style={{ fontSize: 11.5, textAlign: "center", maxWidth: "38em" }}>
          说明：这是一个无需注册的演示流程，双人状态保存在本机浏览器里，不会真的推送给对方。
        </p>
      </div>

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
