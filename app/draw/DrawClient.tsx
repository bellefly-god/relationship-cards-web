"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { CardCover } from "@/components/CardCover";
import { CARDS, type Card } from "@/lib/cards";
import {
  ACTIVITIES,
  RELATIONSHIPS,
  relationshipMap,
  type ActivityId,
  type RelationshipId,
} from "@/lib/relationships";
import { onStoreChange, store } from "@/lib/storage";

type Phase = "idle" | "shaking" | "rolling" | "popping";

export function DrawClient() {
  const router = useRouter();
  const [relation, setRelation] = useState<RelationshipId | "all">("all");
  const [activity, setActivity] = useState<ActivityId | "all">("all");
  const [useMine, setUseMine] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [picked, setPicked] = useState<Card | null>(null);
  const [mine, setMine] = useState<Card[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [last, setLast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setMine(store.getPublished());
    sync();
    return onStoreChange(sync);
  }, []);

  const pool = useMemo(() => {
    const base = useMine ? mine : CARDS;
    return base.filter(
      (c) =>
        (relation === "all" || c.relationship === relation) &&
        (activity === "all" || c.activity === activity),
    );
  }, [relation, activity, useMine, mine]);

  function draw() {
    if (phase !== "idle") return;
    if (pool.length === 0) {
      setError(
        useMine
          ? "你的卡片库还是空的。先创建一张卡，或在左侧切回「公开广场」。"
          : "这个组合暂时没有卡片，换一个关系或题型试试。",
      );
      return;
    }
    setError(null);
    const candidates =
      pool.length > 1 ? pool.filter((c) => c.slug !== last) : pool;
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    setPicked(next);
    setPhase("shaking");
    window.setTimeout(() => setPhase("rolling"), 700);
    window.setTimeout(() => setPhase("popping"), 1250);
    window.setTimeout(() => {
      store.pushHistory(next.slug);
      const isLocal = mine.some((c) => c.slug === next.slug);
      router.push(
        isLocal ? `/my-card/${next.slug}` : `/card/${next.slug}?from=draw`,
      );
    }, 2150);
  }

  function reset() {
    setRelation("all");
    setActivity("all");
    setUseMine(false);
    setError(null);
  }

  const busy = phase !== "idle";

  return (
    <div className="draw-layout">
      <aside
        id="draw-filters"
        className={`filters ${filtersOpen ? "open" : ""}`}
        aria-label="抽卡筛选"
      >
        <div>
          <span className="eyebrow">FILTERS</span>
          <h2>筛选卡片</h2>
        </div>
        <hr className="rule" />

        <div className="filter-group">
          <h3>适合关系</h3>
          <div className="tag-row">
            <button
              type="button"
              className={`tag ${relation === "all" ? "tag-selected" : ""}`}
              aria-pressed={relation === "all"}
              onClick={() => setRelation("all")}
            >
              全部
            </button>
            {RELATIONSHIPS.slice(0, 6).map((r) => (
              <button
                key={r.id}
                type="button"
                className={`tag ${relation === r.id ? "tag-selected" : ""}`}
                aria-pressed={relation === r.id}
                onClick={() => setRelation(r.id)}
              >
                {r.name}
              </button>
            ))}
          </div>
          <details className="more-relations">
            <summary>更多关系（{RELATIONSHIPS.length - 6}）</summary>
            <div className="tag-row" style={{ marginTop: 8 }}>
              {RELATIONSHIPS.slice(6).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={`tag ${relation === r.id ? "tag-selected" : ""}`}
                  aria-pressed={relation === r.id}
                  onClick={() => setRelation(r.id)}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </details>
        </div>

        <hr className="rule" />

        <div className="filter-group">
          <h3>卡片来源</h3>
          <button
            type="button"
            className="check"
            aria-pressed={!useMine}
            onClick={() => setUseMine(false)}
          >
            <span className="box">
              <Icon name="check" size={10} strokeWidth={3} />
            </span>
            公开广场
          </button>
          <button
            type="button"
            className="check"
            aria-pressed={useMine}
            onClick={() => setUseMine(true)}
          >
            <span className="box">
              <Icon name="check" size={10} strokeWidth={3} />
            </span>
            我的卡片{mine.length > 0 ? `（${mine.length}）` : ""}
          </button>
        </div>

        <hr className="rule" />

        <div className="filter-group">
          <h3>互动类型</h3>
          <div className="tag-row">
            <button
              type="button"
              className={`tag ${activity === "all" ? "tag-selected" : ""}`}
              aria-pressed={activity === "all"}
              onClick={() => setActivity("all")}
            >
              全部类型
            </button>
            {ACTIVITIES.map((a) => (
              <button
                key={a.id}
                type="button"
                className={`tag ${activity === a.id ? "tag-selected" : ""}`}
                aria-pressed={activity === a.id}
                onClick={() => setActivity(a.id)}
              >
                {a.name}
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
          <Icon name="refresh" size={14} />
          重置筛选
        </button>

        <p className="muted" style={{ marginTop: "auto", fontSize: 11 }}>
          当前筛选共 {pool.length} 张卡片
        </p>
      </aside>

      <section className="draw-stage" aria-labelledby="draw-title">
        <button
          type="button"
          className="btn btn-outline btn-sm draw-filter-toggle"
          aria-expanded={filtersOpen}
          aria-controls="draw-filters"
          onClick={() => {
            const next = !filtersOpen;
            setFiltersOpen(next);
            if (next) {
              window.setTimeout(() => {
                document
                  .getElementById("draw-filters")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 60);
            }
          }}
        >
          <Icon name="filter" size={14} />
          {filtersOpen ? "收起筛选" : `筛选关系与题型（${pool.length}）`}
        </button>

        <div className="draw-head">
          <span className="eyebrow">GACHA STUDIO / 湖边抽卡</span>
          <h1 id="draw-title">
            {phase === "idle" && "今天，抽一张关系卡。"}
            {phase === "shaking" && "扭蛋机启动了"}
            {phase === "rolling" && "彩球滚了起来"}
            {phase === "popping" && "接住这颗扭蛋"}
          </h1>
          <p className="muted">
            {phase === "idle" && "选好想聊的关系和题型，然后转动扭蛋机。"}
            {phase === "shaking" && "一张卡，正在从湖边的小屋出发。"}
            {phase === "rolling" && "看看哪颗扭蛋会先落下来。"}
            {phase === "popping" && "是今天的第一份小惊喜。"}
          </p>
        </div>

        <div
          className={`machine-wrap ${
            phase === "shaking" ? "is-shaking" : phase === "rolling" ? "is-rolling" : ""
          }`}
        >
          <img
            src="/images/machine.webp"
            width={956}
            height={1126}
            alt="水彩风格的扭蛋机，里面装着粉、蓝、黄的彩球，每颗球上都有一颗心"
            fetchPriority="high"
            decoding="sync"
          />
          {picked && (
            <div className={`pop-card ${phase === "popping" ? "is-out" : ""}`}>
              <CardCover
                card={picked}
                relationship={picked.relationship}
                activity={picked.activity}
                relName={relationshipMap[picked.relationship].name}
                label="none"
              />
            </div>
          )}
        </div>

        <div className="draw-actions">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={draw}
            disabled={busy}
            aria-live="polite"
          >
            <Icon name={busy ? "refresh" : "gacha"} size={17} />
            {phase === "idle" && "启动扭蛋"}
            {phase === "shaking" && "启动中…"}
            {phase === "rolling" && "挑选中…"}
            {phase === "popping" && "打开扭蛋"}
          </button>
          <span className="draw-hint">
            每次抽取仅推荐一张卡，可随时再抽。
          </span>
          {error && (
            <p className="field-error" role="alert" style={{ maxWidth: 360, textAlign: "center" }}>
              {error}{" "}
              <Link href="/create" style={{ textDecoration: "underline" }}>
                去创建
              </Link>
            </p>
          )}
        </div>

        <img className="deco deco-ribbon" src="/images/ribbon.webp" alt="" aria-hidden="true" />
        <img className="deco deco-cat" src="/images/cat.webp" alt="" aria-hidden="true" />
        <img
          className="deco deco-blossom"
          src="/images/blossom.webp"
          alt=""
          aria-hidden="true"
        />
        <img
          className="deco deco-blossom-2"
          src="/images/blossom.webp"
          alt=""
          aria-hidden="true"
        />
        {[12, 28, 46, 63, 78, 91].map((left, i) => (
          <span
            key={left}
            className="petal"
            style={{
              left: `${left}%`,
              animationDuration: `${11 + i * 2}s`,
              animationDelay: `${i * 1.7}s`,
            }}
            aria-hidden="true"
          />
        ))}
      </section>
    </div>
  );
}
