import Link from "next/link";
import { Compass } from "lucide-react";

import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/tools", label: "工具集" },
  { href: "/roadmap", label: "路线图" },
  { href: "/changelog", label: "变更记录" },
  { href: "/boundaries", label: "使用边界" },
  { href: "/checklist", label: "任务勾选" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Compass className="h-5 w-5 text-primary" />
          <span>doubao</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-2">
          {navItems.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="sm">
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}
