"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { CardCover } from "@/components/CardCover";
import { CARDS, type Card } from "@/lib/cards";
import { activityMap, relationshipMap, TINT_CLASS } from "@/lib/relationships";
import { store } from "@/lib/storage";

type Session = { code: string; slug: string; turn: number; answers: string[] };

export function DuoClient() {
  const searchParams = useSearchParams();
  const qCode = searchParams.get("code");
  const qCard = searchParams.get("card");

  const [code, setCode] = useState("H72KPQ");
  const [slug, setSlug] = useState(CARDS[0].slug);
  const [turn, setTurn] = useState(1);
  const [draft, setDraft] = useState("");
  const [answers, setAnswers] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = store.getDuo<Session | null>(null);
    if (qCode) setCode(qCode);
    else if (saved?.code) setCode(saved.code);

    if (qCard && CARDS.some((c) => c.slug === qCard)) {
      setSlug(qCard);
      setTurn(1);
      setAnswers([]);
    } else if (saved?.slug && CARDS.some((c) => c.slug === saved.slug)) {
      setSlug(saved.slug);
      setTurn(saved.turn ?? 1);
      setAnswers(saved.answers ?? []);
    }
    setHydrated(true);
  }, [qCode, qCard]);

  const card: Card = useMemo(
    () => CARDS.find((c) => c.slug === slug) ?? CARDS[0],
    [slug],
  );
  const rel = relationshipMap[card.relationship];
  const act = activityMap[card.activity];
  const done = turn > 2;
  const activePlayer = turn === 1 ? 1 : 2;

  useEffect(() => {
    if (!hydrated) return;
    store.setDuo<Session>({ code, slug, turn, answers });
  }, [code, slug, turn, answers, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1900);
    return () => window.clearTimeout(t);
  }, [toast]);

  function submit() {
    const text = draft.trim();
    if (text.length < 2) {
      setToast("写一点点再提交，哪怕只有一句话");
      return;
    }
    setAnswers((a) => [...a, text]);
    setDraft("");
    setTurn((t) => t + 1);
    setToast(turn === 1 ? "已提交，轮到小满" : "两位都答完了");
  }

  function nextCard() {
    const pool = CARDS.filter((c) => c.slug !== slug);
    const next = pool[Math.floor(Math.random() * pool.length)];
    setSlug(next.slug);
    setTurn(1);
    setAnswers([]);
    setDraft("");
    setToast("换了一张新卡，从小柚子开始");
  }

  async function copy() {
    const url = `${window.location.origin}/duo?code=${code}&card=${card.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setToast("链接已复制");
    } catch {
      setToast("复制失败，请手动复制地址栏");
    }
  }

  return (
    <>
      <div className="session-bar">
        <div className="session-code">
          <Icon name="people" size={16} />
          <span>双人同玩 / {code}</span>
        </div>
        <span className="activity muted" style={{ fontSize: 11.5 }}>
          {done ? "本轮已完成" : "临时邀请 · 退出后结束"}
        </span>
        <button type="button" className="btn btn-ghost btn-sm" onClick={copy}>
          <Icon name="link" size={13} />
          复制链接
        </button>
      </div>

      <div className="container">
        <div className="duo-layout">
            <div className={`player-card ${!done && activePlayer === 1 ? "active" : ""}`}>
              <img src="/images/avatar.webp" width={54} height={54} alt="" />
              <span className="player-name">小柚子</span>
              <span className="player-state">
                {done || turn > 1 ? "已完成" : "作答中"}
              </span>
              <span className="player-turn">PLAYER 01 / 回合 1</span>
            </div>

            <div className="duo-main">
              <article className="duo-card panel">
                <span className="eyebrow">TOGETHER / ROUND 1</span>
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
                <div className="tag-row">
                  <span className={`tag ${TINT_CLASS[rel.tint]}`}>{rel.name}</span>
                  <span className="tag">{act.name}</span>
                </div>
                <h1>{card.title}</h1>
                <p className="detail-question">{card.question}</p>
                <p className="muted" style={{ fontSize: 12.5 }}>
                  {card.instruction}
                </p>
              </article>

              <section className="answer-box-duo panel" aria-labelledby="turn-title">
                <h2 id="turn-title">
                  {done
                    ? "两位玩家都已完成。"
                    : turn === 1
                      ? "轮到小柚子"
                      : "轮到小满"}
                </h2>

                {!done ? (
                  <>
                    <label className="sr-only" htmlFor="answer">
                      你的回答
                    </label>
                    <textarea
                      id="answer"
                      className="textarea"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={
                        turn === 1
                          ? "我记得那天下了很小的雨…"
                          : "我记得窗边的光…"
                      }
                      maxLength={280}
                    />
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12,
                      }}
                    >
                      <span className="muted" style={{ fontSize: 11 }}>
                        {draft.length}/280 · 不必写得漂亮，真实就好
                      </span>
                      <button type="button" className="btn btn-primary" onClick={submit}>
                        <Icon name="check" size={15} />
                        提交回答
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="turn-done">
                      <Icon name="check" size={15} />
                      两张回答都收到了。聊完再点下一张，会换一个新问题。
                    </div>
                    <ol style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {answers.map((a, i) => (
                        <li
                          key={i}
                          style={{
                            padding: "10px 14px",
                            borderRadius: 8,
                            background: "var(--bg-secondary)",
                            fontSize: 13,
                            lineHeight: 1.7,
                          }}
                        >
                          <b style={{ fontSize: 11, color: "var(--text-secondary)" }}>
                            {i === 0 ? "小柚子" : "小满"}
                          </b>
                          <p style={{ marginTop: 2 }}>{a}</p>
                        </li>
                      ))}
                    </ol>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      <button type="button" className="btn btn-primary" onClick={nextCard}>
                        <Icon name="arrow" size={15} />
                        下一张卡片
                      </button>
                      <Link href="/plaza" className="btn btn-ghost">
                        去广场挑一张
                      </Link>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => {
                          setTurn(1);
                          setAnswers([]);
                          setToast("重新开始这一张");
                        }}
                      >
                        <Icon name="refresh" size={14} />
                        重玩这张
                      </button>
                    </div>
                  </>
                )}
              </section>
            </div>

            <div className={`player-card ${!done && activePlayer === 2 ? "active" : ""}`}>
              <img src="/images/avatar.webp" width={54} height={54} alt="" />
              <span className="player-name">小满</span>
              <span className="player-state">
                {done || turn > 2 ? "已完成" : turn === 2 ? "作答中" : "等待中"}
              </span>
              <span className="player-turn">PLAYER 02 / 回合 1</span>
          </div>
        </div>
      </div>

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
