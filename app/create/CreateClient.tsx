"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { CardCover } from "@/components/CardCover";
import { fileToCover } from "@/lib/imageUpload";
import type { Card } from "@/lib/cards";
import {
  ACTIVITIES,
  RELATIONSHIPS,
  TINT_CLASS,
  type ActivityId,
  type RelationshipId,
} from "@/lib/relationships";
import { store } from "@/lib/storage";

type FormState = {
  relationship: RelationshipId;
  activity: ActivityId;
  title: string;
  question: string;
  instruction: string;
  coverUrl?: string;
  visibility: "private" | "public";
};

const EMPTY: FormState = {
  relationship: "couple",
  activity: "qna",
  title: "",
  question: "",
  instruction: "",
  coverUrl: undefined,
  visibility: "public",
};

export function CreateClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editSlug = searchParams.get("edit");
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [published, setPublished] = useState<Card | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [coverError, setCoverError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const rel = RELATIONSHIPS.find((r) => r.id === form.relationship)!;
  const act = ACTIVITIES.find((a) => a.id === form.activity)!;

  const titleLen = form.title.trim().length;
  const questionLen = form.question.trim().length;

  const previewCard = useMemo(
    () => ({
      slug: "preview-card",
      number: "001",
      title: form.title.trim() || "你的卡片标题",
      summary: "",
      question: form.question.trim() || "填写左侧表单后，内容会在这里出现。",
      followUp: "",
      instruction:
        form.instruction.trim() || "不用提前想好答案：听完对方再交换。",
      relationship: form.relationship,
      activity: form.activity,
      author: "",
      likes: 0,
      cover: form.activity,
      date: "",
      scene: "",
      coverUrl: form.coverUrl,
    }),
    [form, rel, act],
  );

  useEffect(() => {
    if (!editSlug) return;
    const existing = [...store.getPublished(), ...store.getDrafts()].find(
      (c) => c.slug === editSlug,
    );
    if (!existing) return;
    setEditing(existing.slug);
    setForm({
      relationship: existing.relationship,
      activity: existing.activity,
      title: existing.title,
      question: existing.question,
      instruction: existing.instruction,
      coverUrl: existing.coverUrl,
      visibility: existing.visibility ?? "public",
    });
  }, [editSlug]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2000);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!previewOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewOpen]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  }

  async function pickCover(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    setCoverError(null);
    const res = await fileToCover(file);
    setUploading(false);
    if (!res.ok) {
      setCoverError(res.error);
      return;
    }
    set("coverUrl", res.dataUrl);
    setToast("封面已更新");
  }

  function validate() {
    const next: Record<string, string> = {};
    if (titleLen < 2) next.title = "标题至少 2 个字";
    if (titleLen > 24) next.title = "标题不要超过 24 个字";
    if (questionLen < 6) next.question = "问题至少 6 个字，具体一点更容易聊";
    if (questionLen > 120) next.question = "问题不要超过 120 个字";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildCard(): Card {
    const stamp = Date.now().toString(36);
    const today = new Date().toISOString().slice(0, 10);
    return {
      slug: `my-${stamp}`,
      number: "—",
      title: form.title.trim(),
      summary: form.question.trim().slice(0, 60),
      question: form.question.trim(),
      followUp: "对方回答之后，你最想追问哪一句？",
      instruction:
        form.instruction.trim() || "不用提前想好答案：听完对方再交换。",
      relationship: form.relationship,
      activity: form.activity,
      author: store.getProfile().name || "我",
      likes: 0,
      cover: form.activity,
      coverUrl: form.coverUrl,
      date: today,
      scene: `适合${rel.name}之间的一次${act.name}。`,
      visibility: form.visibility,
    };
  }

  function saveDraft() {
    if (titleLen === 0 && questionLen === 0) {
      setToast("先写一点内容，再保存草稿");
      return;
    }
    const card = buildCard();
    const drafts = store.getDrafts();
    const ok = store.setDrafts([card, ...drafts].slice(0, 20));
    setToast(ok ? "草稿已保存到「我的卡片」" : "本机存储空间不足，草稿没存下");
  }

  function publish() {
    if (!validate()) {
      setToast("还有几项需要补充");
      return;
    }
    const card = buildCard();
    const list = store.getPublished();
    const ok = editing
      ? store.setPublished(
          list.map((c) => (c.slug === editing ? { ...card, slug: editing } : c)),
        )
      : store.setPublished([card, ...list]);

    if (!ok) {
      setToast("本机存储空间不足：换一张小一点的封面，或先删掉几张旧卡片");
      return;
    }
    if (editing) {
      store.setDrafts(store.getDrafts().filter((c) => c.slug !== editing));
      setPublished({ ...card, slug: editing });
    } else {
      setPublished(card);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (published) {
    return (
      <div className="container">
        <div
          className="panel"
          style={{
            maxWidth: 620,
            margin: "60px auto 90px",
            padding: "44px 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            textAlign: "center",
          }}
        >
          <span className="brand-mark" style={{ width: 56, height: 56, borderRadius: 16 }}>
            <Icon name="check" size={26} />
          </span>
          <span className="eyebrow">PUBLISHED / 发布成功</span>
          <h1 style={{ fontSize: 30 }}>你的卡片已经发布</h1>
          <p className="lede" style={{ fontSize: 14 }}>
            {published.visibility === "public"
              ? "它现在出现在「我的卡片」，也可以在抽卡时被抽到。"
              : "它已经保存在「我的卡片」，仅自己可见。"}
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 8, flexWrap: "wrap", justifyContent: "center" }}>
            <Link href="/cards" className="btn btn-primary">
              <Icon name="cards" size={16} />
              查看我的卡片
            </Link>
            <Link href="/plaza" className="btn btn-ghost">
              去广场
            </Link>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setPublished(null);
                setForm(EMPTY);
              }}
            >
              再写一张
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="create-page">
      <div className="container">
        <div className="create-layout">
          <section className="form-panel panel" aria-labelledby="create-title">
            <span className="eyebrow">{editing ? "CARD STUDIO / EDIT" : "CARD STUDIO"}</span>
            <h1 id="create-title">{editing ? "编辑卡片" : "创建卡片"}</h1>
            <p className="intro">写下你想和对方分享的问题。</p>

            <div className="field">
              <label className="field-label" htmlFor="f-rel">
                关系类型
              </label>
              <select
                id="f-rel"
                className="select"
                value={form.relationship}
                onChange={(e) => set("relationship", e.target.value as RelationshipId)}
              >
                {RELATIONSHIPS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="f-act">
                互动类型
              </label>
              <select
                id="f-act"
                className="select"
                value={form.activity}
                onChange={(e) => set("activity", e.target.value as ActivityId)}
              >
                {ACTIVITIES.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} · {a.blurb}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="f-title">
                卡片标题
              </label>
              <input
                id="f-title"
                className="input"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="例如：如果可以再见一次"
                maxLength={40}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? "err-title" : "hint-title"}
              />
              <span className="field-hint" id="hint-title">
                {titleLen}/24 字{errors.title ? "" : " · 短一点更好记"}
              </span>
              {errors.title && (
                <span className="field-error" id="err-title">
                  {errors.title}
                </span>
              )}
            </div>

            <div className="field">
              <label className="field-label" htmlFor="f-q">
                卡片内容
              </label>
              <textarea
                id="f-q"
                className="textarea"
                value={form.question}
                onChange={(e) => set("question", e.target.value)}
                placeholder="写下你想问的那个问题。越具体，越容易聊起来。"
                maxLength={200}
                aria-invalid={Boolean(errors.question)}
                aria-describedby={errors.question ? "err-q" : "hint-q"}
              />
              <span className="field-hint" id="hint-q">
                {questionLen}/120 字
              </span>
              {errors.question && (
                <span className="field-error" id="err-q">
                  {errors.question}
                </span>
              )}
            </div>

            <div className="field">
              <label className="field-label" htmlFor="f-ins">
                互动说明
              </label>
              <input
                id="f-ins"
                className="input"
                value={form.instruction}
                onChange={(e) => set("instruction", e.target.value)}
                placeholder="不用提前想好答案：听完对方再交换。"
                maxLength={80}
              />
            </div>

            <div className="field">
              <span className="field-label">封面</span>
              <div className="cover-picker">
                <div className="cover-picker-thumb">
                  <CardCover
                    card={previewCard}
                    relationship={form.relationship}
                    activity={form.activity}
                    relName={rel.name}
                    label="none"
                  />
                </div>
                <div className="cover-picker-body">
                  <p className="field-hint" style={{ marginTop: 0 }}>
                    {form.coverUrl
                      ? "正在使用你上传的图片。"
                      : `默认封面按「${rel.name}」自动生成人物关系图，每张卡都不一样。`}
                  </p>
                  <div className="cover-picker-actions">
                    <label className="btn btn-outline btn-sm" htmlFor="f-cover-file">
                      <Icon name="plus" size={14} />
                      {uploading ? "处理中…" : form.coverUrl ? "换一张" : "上传封面"}
                    </label>
                    <input
                      id="f-cover-file"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={pickCover}
                      disabled={uploading}
                    />
                    {form.coverUrl && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                          set("coverUrl", undefined);
                          setCoverError(null);
                        }}
                      >
                        恢复默认
                      </button>
                    )}
                  </div>
                  <span className="field-hint">JPG / PNG / WebP，8MB 以内，会自动裁成 3:2。</span>
                  {coverError && <span className="field-error">{coverError}</span>}
                </div>
              </div>
            </div>

            <div className="field">
              <span className="field-label">可见范围</span>
              <div className="visibility-row" role="radiogroup" aria-label="可见范围">
                <button
                  type="button"
                  className="check"
                  role="radio"
                  aria-checked={form.visibility === "private"}
                  aria-pressed={form.visibility === "private"}
                  onClick={() => set("visibility", "private")}
                >
                  <span className="box">
                    <Icon name="check" size={10} strokeWidth={3} />
                  </span>
                  私有
                </button>
                <button
                  type="button"
                  className="check"
                  role="radio"
                  aria-checked={form.visibility === "public"}
                  aria-pressed={form.visibility === "public"}
                  onClick={() => set("visibility", "public")}
                >
                  <span className="box">
                    <Icon name="check" size={10} strokeWidth={3} />
                  </span>
                  公开
                </button>
              </div>
              <span className="field-hint">
                公开卡片会出现在抽卡池；私有卡片只保存在本机。
              </span>
            </div>
          </section>

          <section className="preview-col" aria-labelledby="preview-title">
            <span className="eyebrow" id="preview-title">
              LIVE PREVIEW / 实时预览
            </span>
            <div className="detail-card" style={{ width: "min(520px, 100%)" }}>
              <div className="detail-top">
                <div className="tag-row">
                  <span className={`tag ${TINT_CLASS[rel.tint]}`}>{rel.name}</span>
                  <span className="tag">{act.name}</span>
                </div>
                <span className="detail-no">CARD / 001</span>
              </div>
              <div className="detail-art">
                <CardCover
                  card={previewCard}
                  relationship={form.relationship}
                  activity={form.activity}
                  relName={rel.name}
                  label="none"
                />
              </div>
              <span className="eyebrow">A QUESTION FOR TWO · 给彼此的问题</span>
              <h2 style={{ fontSize: 28 }}>{previewCard.title}</h2>
              <p className="detail-question">{previewCard.question}</p>
              <div className="instruction">
                <b>互动说明</b>
                <p>{previewCard.instruction}</p>
              </div>
              <div className="author-row">
                <span className="author">
                  <img src="/images/avatar.webp" width={52} height={52} alt="" />
                  由 {store.getProfile().name || "我"} 创作
                </span>
                <span className="card-likes">
                  <Icon name="heart" size={13} />0
                </span>
              </div>
            </div>
            <p className="preview-note">预览用于确认卡片内容与封面效果。</p>
          </section>
        </div>
      </div>

      <div className="action-bar">
        <span className="status">草稿可在「我的卡片」继续编辑。</span>
        <div className="action-bar-inner">
          <button type="button" className="btn btn-ghost" onClick={saveDraft}>
            保存草稿
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setPreviewOpen(true)}
          >
            预览效果
          </button>
          <button type="button" className="btn btn-primary" onClick={publish}>
            <Icon name="arrow" size={15} />
            {editing ? "保存修改" : "发布卡片"}
          </button>
        </div>
      </div>
      </div>

      {previewOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="卡片预览"
          onClick={() => setPreviewOpen(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="detail-top" style={{ marginBottom: 12 }}>
              <span className="eyebrow">PREVIEW / 发布前确认</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setPreviewOpen(false)}
                aria-label="关闭预览"
              >
                ✕
              </button>
            </div>
            <div className="detail-art" style={{ marginBottom: 12 }}>
              <CardCover
                card={previewCard}
                relationship={form.relationship}
                activity={form.activity}
                relName={rel.name}
                label="none"
              />
            </div>
            <h2 style={{ fontSize: 24, marginBottom: 8 }}>{previewCard.title}</h2>
            <p className="detail-question" style={{ marginBottom: 12 }}>
              {previewCard.question}
            </p>
            <div className="instruction" style={{ marginBottom: 14 }}>
              <b>互动说明</b>
              <p>{previewCard.instruction}</p>
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setPreviewOpen(false)}
              >
                返回编辑
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setPreviewOpen(false);
                  publish();
                }}
              >
                <Icon name="check" size={15} />
                确认发布
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
