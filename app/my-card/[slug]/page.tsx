import type { Metadata } from "next";
import { LocalCard } from "./LocalCard";

export const metadata: Metadata = {
  title: "我的卡片",
  description: "查看保存在本机的关系卡片。",
  robots: { index: false, follow: false },
};

export default async function LocalCardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <LocalCard slug={slug} />;
}
