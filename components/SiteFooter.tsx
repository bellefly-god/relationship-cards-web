import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@/lib/site";
import { CARDS } from "@/lib/cards";
import { Icon } from "./Icon";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <Link href="/" className="brand">
            <span className="brand-mark">
              <Icon name="gacha" size={20} />
            </span>
            <span className="brand-text">
              <span className="brand-name">关系互动卡</span>
              <span className="brand-sub">Relationship Cards</span>
            </span>
          </Link>

          <nav className="footer-links" aria-label="页脚导航">
            {FOOTER_LINKS.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/privacy">隐私说明</Link>
          </nav>

          <span className="copyright">© 2026 关系互动卡</span>
        </div>

        <p className="footer-note">
          关系互动卡是一个免费的中文关系话题卡工具，提供 {CARDS.length}
          张公开卡片与自定义创建功能。所有回答只发生在你和对方之间，我们不做永久关系空间、不保存聊天记录；收藏、草稿与个人资料仅存放在你自己的浏览器本地。
        </p>
      </div>
    </footer>
  );
}
