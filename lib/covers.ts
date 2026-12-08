import type { RelationshipId } from "./relationships";

/**
 * 关系 → 插画底图。
 *
 * 有底图的关系走「全幅插画 + 底部渐隐 + 文字」版式；
 * 没有底图的关系回退到内联 SVG 人物关系图。
 *
 * 加一张图只需要两步：
 * 1. 把 {name}-600.webp / {name}-960.webp / {name}.webp 放进 public/images/art/
 * 2. 在下面登记 { 关系: "name" }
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

export const artOf = (rel: RelationshipId): string | undefined => RELATION_ART[rel];

/** 有底图的关系数量，用于统计与文档 */
export const ART_COVERAGE = Object.keys(RELATION_ART).length;

export type ArtCrop = {
  x: number;
  y: number;
  flip: boolean;
  zoom: number;
};

/**
 * 同一张底图靠裁切焦点、翻转、微缩放出差异。
 * 全部由 slug 哈希决定，服务端与客户端算出同一个值，不会水合不一致。
 */
export function artCrop(slug: string): ArtCrop {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h >>>= 0;

  const xs = [22, 36, 50, 64, 78];
  const ys = [28, 40, 52, 64, 76];
  const zooms = [1.08, 1.22, 1.36, 1.5];

  return {
    x: xs[h % xs.length],
    y: ys[(h >>> 3) % ys.length],
    flip: ((h >>> 6) & 1) === 1,
    zoom: zooms[(h >>> 8) % zooms.length],
  };
}

/** 底图的 srcSet，三档宽度 */
export const artSrcSet = (name: string) =>
  `/images/art/${name}-600.webp 600w, /images/art/${name}-960.webp 960w, /images/art/${name}.webp 1200w`;
