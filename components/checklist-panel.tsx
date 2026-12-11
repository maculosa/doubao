"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const initialItems = [
  { id: "home", label: "首页入口与思路卡片", done: true },
  { id: "responsive", label: "响应式布局检查", done: false },
  { id: "tools-page", label: "小工具页面", done: false },
];

export function ChecklistPanel() {
  const [items, setItems] = useState(initialItems);
  const doneCount = items.filter((item) => item.done).length;

  const toggle = (id: string) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>路线勾选示例</CardTitle>
        <CardDescription>点击条目切换完成状态；状态只保存在当前浏览器页面，刷新后恢复初始状态。</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <ul className="grid gap-3">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={item.done}
                onClick={() => toggle(item.id)}
                className={cn(
                  "flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 text-left text-sm transition-colors",
                  item.done
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-border bg-surface text-foreground hover:bg-background"
                )}
              >
                {item.done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">已完成 {doneCount} / {items.length}</p>
      </CardContent>
    </Card>
  );
}
