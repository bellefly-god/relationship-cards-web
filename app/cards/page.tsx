import type { Metadata } from "next";
import { MyCardsClient } from "./MyCardsClient";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "我的卡片 · 创建、收藏与草稿",
  description:
    "管理你在关系互动卡里创建的卡片、收藏和草稿。切换公开或私有、继续编辑，或把草稿发布出去。",
  path: "/cards",
  noIndex: true,
});

export default function CardsPage() {
  return (
    <>
      <MyCardsClient />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "首页", path: "/" },
          { name: "我的卡片", path: "/cards" },
        ])}
      />
    </>
  );
}
