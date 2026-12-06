"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";

const TABS = [
  { href: "/", label: "首页", icon: "home" },
  { href: "/draw", label: "抽卡", icon: "gacha" },
  { href: "/cards", label: "我的卡片", icon: "cards" },
  { href: "/plaza", label: "广场", icon: "plaza" },
  { href: "/profile", label: "我的", icon: "user" },
];

export function TabBar() {
  const pathname = usePathname() || "/";
  const active = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/cards") return pathname === "/cards" || pathname === "/create";
    if (href === "/draw") return pathname === "/draw" || pathname.startsWith("/card/");
    return pathname.startsWith(href);
  };

  return (
    <nav className="tabbar" aria-label="移动端导航">
      {TABS.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          aria-current={active(t.href) ? "page" : undefined}
        >
          <Icon name={t.icon} size={20} />
          <span>{t.label}</span>
        </Link>
      ))}
    </nav>
  );
}
