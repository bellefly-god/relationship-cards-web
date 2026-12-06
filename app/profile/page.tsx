import type { Metadata } from "next";
import { ProfileClient } from "./ProfileClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "个人资料",
  description: "修改昵称、用户名与个人简介。资料只保存在本机浏览器。",
  path: "/profile",
  noIndex: true,
});

export default function ProfilePage() {
  return <ProfileClient />;
}
