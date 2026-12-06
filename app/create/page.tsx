import type { Metadata } from "next";
import { Suspense } from "react";
import { CreateClient } from "./CreateClient";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "创建卡片 · 写下你自己的关系话题",
  description:
    "免费创建属于你的关系话题卡：选择关系与互动类型，写下标题、问题和互动说明，实时预览封面效果，保存草稿或发布。",
  path: "/create",
  keywords: ["创建卡片", "自定义话题卡", "写一个问题", "关系卡片制作"],
});

export default function CreatePage() {
  return (
    <>
      <Suspense fallback={<div className="container" style={{ padding: "60px 0" }}>加载编辑器…</div>}>
        <CreateClient />
      </Suspense>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "首页", path: "/" },
            { name: "创建卡片", path: "/create" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "创建关系卡片",
            url: "https://relationship-cards-web.vercel.app/create",
            description: "选择关系、写下问题、实时预览并发布一张关系话题卡。",
            inLanguage: "zh-CN",
          },
        ]}
      />
    </>
  );
}
