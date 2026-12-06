import type { Metadata } from "next";
import Link from "next/link";
import { DrawClient } from "./DrawClient";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { CARDS } from "@/lib/cards";

export const metadata: Metadata = buildMetadata({
  title: "开始抽卡 · 随机抽一张关系话题卡",
  description:
    "选择关系与互动类型，转动扭蛋机随机抽取一张关系话题卡。情侣、朋友、家人、室友、同事都能用，抽到就能开始聊，不用提前准备。",
  path: "/draw",
  keywords: ["随机抽卡", "关系话题卡", "情侣问题抽取", "破冰问题", "双人聊天话题"],
});

export default function DrawPage() {
  return (
    <>
      <link rel="preload" as="image" href="/images/machine.webp" fetchPriority="high" />
      <DrawClient />

      <div className="container">
        <section
          className="section"
          style={{ borderTop: "1px solid var(--border)", paddingBlock: 32 }}
          aria-labelledby="draw-seo"
        >
          <div style={{ maxWidth: 760 }}>
            <h2 id="draw-seo" style={{ fontSize: 22, marginBottom: 10 }}>
              关于随机抽卡
            </h2>
            <p className="lede" style={{ fontSize: 14 }}>
              抽卡页会从 {CARDS.length} 张公开卡片中随机推荐一张。左侧筛选决定抽卡范围：先选关系（例如情侣、朋友、家人），再选互动类型（问答、默契、挑战、回忆、表达、选择），扭蛋机只会从符合条件的卡片里抽。同一轮里不会立刻重复上一张。
            </p>
            <p className="muted" style={{ marginTop: 10 }}>
              想先了解每种类型的区别，看
              <Link href="/guide" style={{ color: "var(--brand-error)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                玩法指南
              </Link>
              ；想自己写一张，去
              <Link href="/create" style={{ color: "var(--brand-error)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                创建卡片
              </Link>
              。
            </p>
          </div>
        </section>
      </div>

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "首页", path: "/" },
            { name: "开始抽卡", path: "/draw" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "开始抽卡",
            url: "https://relationship-cards-web.vercel.app/draw",
            description:
              "按关系和互动类型筛选，随机抽取一张关系话题卡。",
            inLanguage: "zh-CN",
          },
        ]}
      />
    </>
  );
}
