export const SITE = {
  name: "关系互动卡",
  nameEn: "Relationship Cards",
  tagline: "抽一张卡，靠近一点点。",
  description:
    "关系互动卡是一个免费的中文关系话题卡工具：抽取、创建并分享相处话题，和伴侣、朋友、家人轮流回答，为平常的一天多留一点温度。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://relationship-cards-web.vercel.app",
  locale: "zh_CN",
  lang: "zh-CN",
  author: "关系互动卡编辑部",
  email: "hello@relationship-cards.app",
  founded: "2026",
  keywords: [
    "关系互动卡",
    "关系卡",
    "聊天话题卡片",
    "情侣问题",
    "朋友聊天话题",
    "破冰问题",
    "双人问答",
    "相处话题",
    "话题卡",
    "deep talk 问题",
  ],
} as const;

export const NAV = [
  { href: "/", label: "首页" },
  { href: "/draw", label: "开始抽卡" },
  { href: "/cards", label: "我的卡片" },
  { href: "/plaza", label: "卡片广场" },
] as const;

export const FOOTER_LINKS = [
  { href: "/draw", label: "开始抽卡" },
  { href: "/plaza", label: "卡片广场" },
  { href: "/chains", label: "追问系列" },
  { href: "/guide", label: "玩法指南" },
  { href: "/about", label: "关于我们" },
] as const;

export function absoluteUrl(path = "/") {
  return new URL(path, SITE.url).toString();
}
