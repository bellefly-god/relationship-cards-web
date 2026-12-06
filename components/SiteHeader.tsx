"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/site";
import { Icon } from "./Icon";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/cards") return pathname === "/cards" || pathname === "/create";
  if (href === "/draw") return pathname === "/draw" || pathname.startsWith("/card/");
  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname() || "/";

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="关系互动卡 · 返回首页">
          <span className="brand-mark">
            <Icon name="gacha" size={20} />
          </span>
          <span className="brand-text">
            <span className="brand-name">关系互动卡</span>
            <span className="brand-sub">Relationship Cards</span>
          </span>
        </Link>

        <nav className="nav" aria-label="主导航">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/plaza" className="header-search" aria-label="搜索卡片">
            <Icon name="search" size={14} />
            <span>搜索卡片</span>
          </Link>
          <Link href="/profile" className="login-link">
            <Icon name="arrow" size={14} />
            登录
          </Link>
          <Link href="/create" className="btn btn-primary btn-sm">
            <Icon name="plus" size={14} />
            创建卡片
          </Link>
        </div>
      </div>
    </header>
  );
}
