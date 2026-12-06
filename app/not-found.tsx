import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <div className="container">
      <div className="empty" style={{ marginBlock: 70, borderStyle: "solid" }}>
        <Icon name="search" size={28} />
        <h1 style={{ fontSize: 26 }}>这张卡不在牌堆里</h1>
        <p>链接可能已经失效，或者卡片被作者收回了。</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          <Link href="/plaza" className="btn btn-primary btn-sm">
            去卡片广场
          </Link>
          <Link href="/draw" className="btn btn-outline btn-sm">
            随机抽一张
          </Link>
        </div>
      </div>
    </div>
  );
}
