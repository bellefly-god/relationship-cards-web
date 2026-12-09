import type { RelationshipId } from "./relationships";

/**
 * 关系 → 默认插画底图。
 *
 * 实际渲染不直接一对一使用这张表，而是走 ART_POOLS：
 * 同一族关系共用一组底图，卡片按 slug 在池内轮换。
 * 这样既保留「按关系区分画面」的语义，又不会一张图被几十张卡反复使用。
 */
export const RELATION_ART: Partial<Record<RelationshipId, string>> = {
  couple: "couple",
  dating: "dating",
  spouse: "spouse",
  family: "family",
  "parent-child": "parent-child",
  siblings: "siblings",
  friends: "friends",
  "new-friends": "new-friends",
  "best-friends": "best-friends",
  classmates: "classmates",
  roommates: "roommates",
  colleagues: "colleagues",
  "travel-buddies": "travel-buddies",
};

/**
 * 关系族图池。每张卡按 slug 在池内取一张，同族关系共享。
 * 顺序：本关系优先放前面，保证「关系感」不丢。
 */
export const ART_POOLS: Partial<Record<RelationshipId, string[]>> = {
  couple: ["couple", "spouse", "dating"],
  dating: ["dating", "couple", "spouse"],
  spouse: ["spouse", "couple", "family"],
  family: ["family", "parent-child", "siblings"],
  "parent-child": ["parent-child", "family", "siblings"],
  siblings: ["siblings", "family", "parent-child"],
  friends: ["friends", "best-friends", "new-friends"],
  "new-friends": ["new-friends", "friends", "classmates"],
  "best-friends": ["best-friends", "friends", "travel-buddies"],
  classmates: ["classmates", "roommates", "colleagues"],
  roommates: ["roommates", "classmates", "colleagues"],
  colleagues: ["colleagues", "classmates", "roommates"],
  "travel-buddies": ["travel-buddies", "best-friends", "classmates"],
};

export function slugHash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const artOf = (rel: RelationshipId): string | undefined => RELATION_ART[rel];

/** 按卡片 slug 从关系族图池中稳定选图 */
export const artOfCard = (slug: string, rel: RelationshipId): string | undefined => {
  const pool = ART_POOLS[rel];
  if (!pool?.length) return artOf(rel);
  return pool[slugHash(slug) % pool.length];
};

/** 有底图的关系数量，用于统计与文档 */
export const ART_COVERAGE = Object.keys(RELATION_ART).length;

export type ArtCrop = {
  x: number;
  y: number;
  flip: boolean;
  zoom: number;
};

/**
 * 同一张底图靠裁切焦点、翻转、景别拉开差异。
 * 全部由 slug 哈希决定，服务端与客户端算出同一个值，不会水合不一致。
 */
export function artCrop(slug: string): ArtCrop {
  const h = slugHash(slug);
  // 景别五档：从全景到局部特写；特写下主体会被裁掉大半，重复感明显降低
  // 焦点不取 0/100 极端边缘：水彩底图留白多，裁到边缘会变成白板
  const xs = [12, 25, 38, 50, 62, 75, 88];
  const ys = [14, 28, 42, 56, 70, 84];
  const zooms = [1, 1.18, 1.4, 1.65, 1.9];

  return {
    x: xs[(h >>> 2) % xs.length],
    y: ys[(h >>> 7) % ys.length],
    flip: ((h >>> 11) & 1) === 1,
    zoom: zooms[(h >>> 13) % zooms.length],
  };
}

export type CoverVariant = {
  tone: number;
  shape: number;
  veil: "bottom" | "left" | "top" | "right";
};

/**
 * 版式/色调变体。五档色调 + 五种柔光构图 + 四种渐隐方向，
 * 与裁切、图池叠加后，同一族关系里的卡片也能明显区分。
 */
export function coverVariant(slug: string): CoverVariant {
  const h = slugHash(`v:${slug}`);
  const veils = ["bottom", "left", "top", "right"] as const;
  return {
    tone: (h >>> 3) % 5,
    shape: (h >>> 9) % 5,
    veil: veils[(h >>> 15) % veils.length],
  };
}

/** 底图的 srcSet，三档宽度 */
export const artSrcSet = (name: string) =>
  `/images/art/${name}-600.webp 600w, /images/art/${name}-960.webp 960w, /images/art/${name}.webp 1200w`;
