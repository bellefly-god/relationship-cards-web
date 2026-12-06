"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { DEFAULT_PROFILE, store, type Profile } from "@/lib/storage";

const MENU = [
  { label: "个人资料", href: "/profile", icon: "user" },
  { label: "我的卡片", href: "/cards", icon: "cards" },
  { label: "收藏夹", href: "/cards#fav-title", icon: "heart" },
  { label: "玩法指南", href: "/guide", icon: "book" },
];

export function ProfileClient() {
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [saved, setSaved] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setProfile(store.getProfile());
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 1900);
    return () => window.clearTimeout(t);
  }, [toast]);

  function save() {
    if (profile.name.trim().length < 1) {
      setToast("昵称不能为空");
      return;
    }
    store.setProfile({
      ...profile,
      name: profile.name.trim(),
      bio: profile.bio.trim(),
    });
    setSaved(true);
    setToast("已保存到本机");
    window.setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="container">
      <div className="profile-layout">
        <aside className="profile-aside panel" aria-label="账号菜单">
          <div className="identity">
            <img src="/images/avatar.webp" width={54} height={54} alt="头像" />
            <div>
              <h2>{profile.name || "小柚子"}</h2>
              <span>{profile.handle || "@youzi_lakeside"}</span>
            </div>
          </div>
          <hr className="rule" />
          <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {MENU.map((m, i) => (
              <Link
                key={m.href}
                href={m.href}
                className="menu-link"
                aria-current={i === 0 ? "page" : undefined}
              >
                <Icon name={m.icon} size={15} />
                {m.label}
              </Link>
            ))}
          </nav>
          <hr className="rule" />
          <p className="muted" style={{ fontSize: 11, lineHeight: 1.7 }}>
            这个站点没有账号系统。资料只保存在当前浏览器，不会上传到服务器。
          </p>
        </aside>

        <section className="profile-form panel" aria-labelledby="profile-title">
          <span className="eyebrow">MY PROFILE</span>
          <h1 id="profile-title">个人资料</h1>
          <p className="muted" style={{ fontSize: 12.5, marginTop: -8 }}>
            这些信息会显示在你创建的卡片上。
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img
              src="/images/avatar.webp"
              width={72}
              height={72}
              alt="当前头像"
              style={{ borderRadius: "50%" }}
            />
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setToast("演示版使用固定头像，暂不支持上传")}
            >
              更换头像
            </button>
          </div>

          <hr className="rule" />

          <div className="field">
            <label className="field-label" htmlFor="p-name">
              昵称
            </label>
            <input
              id="p-name"
              className="input"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              maxLength={16}
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="p-handle">
              用户名
            </label>
            <input
              id="p-handle"
              className="input"
              value={profile.handle}
              onChange={(e) => setProfile({ ...profile, handle: e.target.value })}
              maxLength={30}
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="p-bio">
              个人简介
            </label>
            <textarea
              id="p-bio"
              className="textarea"
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              maxLength={80}
            />
            <span className="field-hint">{profile.bio.length}/80 字</span>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="p-email">
              邮箱
            </label>
            <input
              id="p-email"
              className="input"
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            />
            <span className="field-hint">仅本机保存，用于示例展示，不会发送邮件。</span>
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button type="button" className="btn btn-primary" onClick={save}>
              <Icon name="check" size={15} />
              {saved ? "已保存" : "保存修改"}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setProfile(DEFAULT_PROFILE);
                store.setProfile(DEFAULT_PROFILE);
                setToast("已恢复默认资料");
              }}
            >
              恢复默认
            </button>
          </div>
        </section>
      </div>

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
