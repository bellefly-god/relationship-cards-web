import type { Metadata } from "next";
import { Suspense } from "react";
import { DuoClient } from "./DuoClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "双人同玩 · 轮流回答同一张卡",
  description: "两个人轮流回答同一张关系卡片，答完可以换下一张。",
  path: "/duo",
  noIndex: true,
});

export default function DuoPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: "60px 0" }}>准备双人牌桌…</div>}>
      <DuoClient />
    </Suspense>
  );
}
