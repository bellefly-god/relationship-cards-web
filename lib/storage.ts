"use client";

import type { Card } from "./cards";

const KEYS = {
  favorites: "rc:favorites",
  published: "rc:published",
  drafts: "rc:drafts",
  profile: "rc:profile",
  history: "rc:history",
  duo: "rc:duo",
} as const;

export type Profile = {
  name: string;
  handle: string;
  bio: string;
  email: string;
};

export const DEFAULT_PROFILE: Profile = {
  name: "小柚子",
  handle: "@youzi_lakeside",
  bio: "喜欢把散步时想到的问题写成卡。",
  email: "youzi@example.com",
};

export const DEFAULT_FAVORITES = ["wan-an-xiao-wen-ti", "hui-dao-na-nian-chun-tian"];

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("rc:storage", { detail: { key } }));
    return true;
  } catch {
    // 配额写满或隐私模式：交给调用方提示用户
    return false;
  }
}

export const store = {
  keys: KEYS,
  getFavorites: () => read<string[]>(KEYS.favorites, DEFAULT_FAVORITES),
  setFavorites: (v: string[]) => write(KEYS.favorites, v),
  getPublished: () => read<Card[]>(KEYS.published, []),
  setPublished: (v: Card[]) => write(KEYS.published, v),
  getDrafts: () => read<Card[]>(KEYS.drafts, []),
  setDrafts: (v: Card[]) => write(KEYS.drafts, v),
  getProfile: () => read<Profile>(KEYS.profile, DEFAULT_PROFILE),
  setProfile: (v: Profile) => write(KEYS.profile, v),
  getHistory: () => read<string[]>(KEYS.history, []),
  pushHistory: (slug: string) => {
    const h = read<string[]>(KEYS.history, []);
    write(KEYS.history, [slug, ...h.filter((s) => s !== slug)].slice(0, 30));
  },
  getDuo: <T,>(fallback: T) => read<T>(KEYS.duo, fallback),
  setDuo: <T,>(v: T) => write(KEYS.duo, v),
  clearDuo: () => write(KEYS.duo, null),
};

export function onStoreChange(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => cb();
  window.addEventListener("rc:storage", handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener("rc:storage", handler);
    window.removeEventListener("storage", handler);
  };
}
