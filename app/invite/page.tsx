import type { Metadata } from "next";
import { Suspense } from "react";
import { InviteClient } from "./InviteClient";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "邀请朋友一起玩 · 双人轮流回答",
  description:
    "生成一个临时邀请链接，和朋友、伴侣轮流回答同一张关系卡片。无需注册，互动结束后不保存回答。",
  path: "/invite",
  keywords: ["双人问答", "邀请朋友", "两个人一起玩", "轮流回答"],
});

export default function InvitePage() {
  return (
    <>
      <Suspense fallback={<div className="container" style={{ padding: "60px 0" }}>准备邀请…</div>}>
        <InviteClient />
      </Suspense>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "首页", path: "/" },
          { name: "邀请朋友", path: "/invite" },
        ])}
      />
    </>
  );
}
