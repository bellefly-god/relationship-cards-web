import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "隐私说明 · 我们不保存你的回答",
  description:
    "关系互动卡没有账号系统与后端数据库。回答只在当前页面，收藏、草稿与个人资料保存在浏览器本地。这里说明我们具体存了什么、没存什么。",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="container">
      <article className="prose-page">
        <nav aria-label="面包屑" className="eyebrow" style={{ marginBottom: 14 }}>
          <Link href="/">首页</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">隐私说明</span>
        </nav>

        <h1>隐私说明</h1>
        <p className="updated">最后更新：2026-12-06</p>

        <div className="callout">
          <p>
            简短版：我们不做账号，也没有后端数据库。你的回答不会离开当前页面；收藏、草稿和个人资料只存在你自己的浏览器里。
          </p>
        </div>

        <h2>我们不收集什么</h2>
        <ul>
          <li>不收集姓名、手机号、身份证件或精确位置。</li>
          <li>不保存你在双人页或卡片页输入的回答内容。</li>
          <li>不建立关系空间，不记录「你和谁玩了多久」。</li>
          <li>不使用第三方广告或跨站追踪像素。</li>
        </ul>

        <h2>浏览器本地保存了什么</h2>
        <p>为了让你刷新页面后不丢失操作，以下数据会写入浏览器的 localStorage：</p>
        <ul>
          <li>
            <strong>收藏列表</strong>：你收藏过的卡片标识。
          </li>
          <li>
            <strong>我的卡片</strong>：你创建或保存为草稿的卡片内容。
          </li>
          <li>
            <strong>个人资料</strong>：昵称、用户名、简介、邮箱（仅用于显示，不会发送）。
          </li>
          <li>
            <strong>双人会话</strong>：当前邀请码、卡片和回答草稿，用于刷新后继续。
          </li>
        </ul>
        <p>
          这些数据只存在你的设备上，我们无法读取。清除浏览器站点数据、使用无痕模式或更换设备后，它们会消失且无法恢复。
        </p>

        <h2>托管与日志</h2>
        <p>
          站点部署在 Vercel。作为托管服务商，Vercel
          可能会记录访问日志（IP、时间、请求路径、User-Agent），用于安全和性能分析。这部分数据不由我们直接管理，具体规则见 Vercel 的隐私政策。
        </p>

        <h2>外部链接</h2>
        <p>
          页面中可能包含指向外部网站的链接。离开本站后，你的数据将受对方隐私政策约束，我们无法控制。
        </p>

        <h2>儿童</h2>
        <p>
          本产品面向一般用户，不针对 13 岁以下儿童设计，也不会主动收集儿童的个人信息。
        </p>

        <h2>联系我们</h2>
        <p>
          对隐私有疑问，或希望我们说明某项数据处理方式，请发邮件到{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>。
        </p>
      </article>
    </div>
  );
}
