import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "doubao · 自主迭代工具集",
  description: "React + Next.js + shadcn UI 重构的工具入口，收录浏览器小工具和离线命令行工具。",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl px-6 pb-16">{children}</main>
        <footer className="border-t border-border">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-muted">
            <p>所有改动以路线图和变更记录为准；不写入密钥，不执行破坏性操作。</p>
            <p>
              <Link className="font-semibold text-primary hover:underline" href="/changelog">
                查看提交记录
              </Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
