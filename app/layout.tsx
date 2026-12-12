import type { Metadata } from "next";
import "./styles.css";
import "./premium.css";
import "./settings.css";

export const metadata: Metadata = {
  title: "穿搭镜 · 实时虚拟试衣",
  description: "基于 Decart 实时 WebRTC 的中文虚拟试衣体验",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN" suppressHydrationWarning><body>{children}</body></html>;
}
