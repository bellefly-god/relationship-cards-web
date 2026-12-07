"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CardTile } from "@/components/CardTile";
import { Icon } from "@/components/Icon";
import { PAGE_SIZE, type Card } from "@/lib/cards";
import {
  ACTIVITIES,
  RELATIONSHIPS,
  type ActivityId,
  type RelationshipId,
} from "@/lib/relationships";

type Props = {
  cards: Card[];
  initial: {
    q: string;
    relationship: string;
    activity: string;
    sort: string;
    page: number;
  };
};

const SORTS = [
  { id: "recommend", label: "推荐" },
  { id: "latest", label: "最新" },
  { id: "popular", label: "热门" },
];

export function PlazaClient({ cards, initial }: Props) {
  const router = useRouter();
  const [q, setQ] = useState(initial.q);
  const [relationship, setRelationship] = useState<string>(initial.relationship);
  const [activity, setActivity] = useState<string>(initial.activity);
  const [sort, setSort] = useState(initial.sort || "recommend");
  const [page, setPage] = useState(initial.page || 1);
  const [showFilters, setShowFilters] = useState(false);
  const first = useRef(true);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = cards.filter((c) => {
      const relOk = relationship === "all" || c.relationship === relationship;
      const actOk = activity === "all" || c.activity === activity;
      const qOk =
        !needle ||
        [c.title, c.summary, c.question, c.author].some((v) =>
          v.toLowerCase().includes(needle),
        );
      return relOk && actOk && qOk;
    });
    if (sort === "popular") return list.sort((a, b) => b.likes - a.likes);
    if (sort === "latest") return list.sort((a, b) => (a.date < b.date ? 1 : -1));
    return list;
  }, [cards, q, relationship, activity, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);

  // 卡片数量增长后页码会很多，只保留首尾与当前页附近，其余折叠
  const pageList = useMemo<(number | "gap")[]>(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const keep = new Set([1, totalPages, current, current - 1, current + 1]);
    const sorted = [...keep].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
    const out: (number | "gap")[] = [];
    let prev = 0;
    for (const n of sorted) {
      if (prev && n - prev > 1) out.push("gap");
      out.push(n);
      prev = n;
    }
    return out;
  }, [totalPages, current]);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (relationship !== "all") params.set("relationship", relationship);
    if (activity !== "all") params.set("activity", activity);
    if (sort !== "recommend") params.set("sort", sort);
    if (current > 1) params.set("page", String(current));
    const qs = params.toString();
    router.replace(qs ? `/plaza?${qs}` : "/plaza", { scroll: false });
  }, [q, relationship, activity, sort, current, router]);

  function reset() {
    setQ("");
    setRelationship("all");
    setActivity("all");
    setSort("recommend");
    setPage(1);
  }

  const hasFilter =
    q !== "" || relationship !== "all" || activity !== "all" || sort !== "recommend";

  return (
    <>
      <div className="search-row">
        <div className="search-box">
          <span className="icon">
            <Icon name="search" size={16} />
          </span>
          <input
            className="input"
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            placeholder="搜索卡片名称、作者或关键词"
            aria-label="搜索卡片"
          />
        </div>
        {hasFilter && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
            <Icon name="refresh" size={14} />
            重置
          </button>
        )}
      </div>

      <div className="sort-row" role="group" aria-label="排序方式">
        <span className="muted" style={{ fontSize: 12 }}>
          排序
        </span>
        {SORTS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`tag ${sort === s.id ? "tag-selected" : ""}`}
            aria-pressed={sort === s.id}
            onClick={() => {
              setSort(s.id);
              setPage(1);
            }}
          >
            {s.label}
          </button>
        ))}
        <button
          type="button"
          className="btn btn-outline btn-sm mobile-only"
          style={{ marginLeft: "auto" }}
          onClick={() => setShowFilters((v) => !v)}
          aria-expanded={showFilters}
        >
          <Icon name="filter" size={14} />
          筛选
        </button>
      </div>

      <div className={`filter-panel panel ${showFilters ? "show-mobile" : ""}`}>
        <div className="filter-line">
          <span className="label">关系类型</span>
          <button
            type="button"
            className={`tag ${relationship === "all" ? "tag-selected" : ""}`}
            aria-pressed={relationship === "all"}
            onClick={() => {
              setRelationship("all");
              setPage(1);
            }}
          >
            不限关系
          </button>
          {RELATIONSHIPS.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`tag ${relationship === r.id ? "tag-selected" : ""}`}
              aria-pressed={relationship === r.id}
              onClick={() => {
                setRelationship(r.id);
                setPage(1);
              }}
            >
              {r.name}
            </button>
          ))}
        </div>
        <div className="filter-line">
          <span className="label">互动类型</span>
          <button
            type="button"
            className={`tag ${activity === "all" ? "tag-selected" : ""}`}
            aria-pressed={activity === "all"}
            onClick={() => {
              setActivity("all");
              setPage(1);
            }}
          >
            不限类型
          </button>
          {ACTIVITIES.map((a) => (
            <button
              key={a.id}
              type="button"
              className={`tag ${activity === a.id ? "tag-selected" : ""}`}
              aria-pressed={activity === a.id}
              onClick={() => {
                setActivity(a.id);
                setPage(1);
              }}
            >
              {a.name}
            </button>
          ))}
        </div>
      </div>

      <p className="muted" style={{ marginBottom: 14 }}>
        共 {filtered.length} 张卡片
        {relationship !== "all" &&
          ` · ${RELATIONSHIPS.find((r) => r.id === relationship)?.name ?? ""}`}
        {activity !== "all" &&
          ` · ${ACTIVITIES.find((a) => a.id === activity)?.name ?? ""}`}
      </p>

      {visible.length > 0 ? (
        <>
          <h2 className="sr-only">卡片列表</h2>
          <div className="card-grid">
            {visible.map((card, i) => (
              <CardTile key={card.slug} card={card} priority={i < 3} />
            ))}
          </div>
        </>
      ) : (
        <div className="empty">
          <Icon name="search" size={26} />
          <h2>没有找到匹配的卡片</h2>
          <p>试试换一个关系或关键词，也可以自己写一张。</p>
          <div style={{ display: "flex", gap: 10 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={reset}>
              清空筛选
            </button>
            <Link href="/create" className="btn btn-primary btn-sm">
              创建卡片
            </Link>
          </div>
        </div>
      )}

      {totalPages > 1 && (
        <nav className="pagination" aria-label="分页">
          <button
            type="button"
            className="page-btn"
            onClick={() => setPage(current - 1)}
            disabled={current === 1}
            aria-label="上一页"
          >
            <Icon name="left" size={14} />
          </button>
          {pageList.map((n, i) =>
            n === "gap" ? (
              <span key={`gap-${i}`} className="page-gap" aria-hidden="true">
                …
              </span>
            ) : (
              <button
                key={n}
                type="button"
                className="page-btn"
                aria-current={n === current ? "page" : undefined}
                onClick={() => setPage(n)}
              >
                {String(n).padStart(2, "0")}
              </button>
            ),
          )}
          <span className="page-status" aria-live="polite">
            {current} / {totalPages}
          </span>
          <button
            type="button"
            className="page-btn"
            onClick={() => setPage(current + 1)}
            disabled={current === totalPages}
            aria-label="下一页"
          >
            <Icon name="arrow" size={14} />
          </button>
        </nav>
      )}
    </>
  );
}
