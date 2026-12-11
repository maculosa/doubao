"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ExternalLink, TerminalSquare } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toolCategories, type Tool } from "@/lib/tools";

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Card className="flex flex-col gap-4">
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>{tool.title}</CardTitle>
          <Badge variant={tool.runtime === "browser" ? "default" : "outline"}>
            {tool.runtime === "browser" ? "浏览器" : "CLI"}
          </Badge>
        </div>
        <CardDescription>{tool.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{tool.category}</Badge>
          <Badge variant="outline">{tool.sourcePath}</Badge>
        </div>
        {tool.command ? (
          <pre className="overflow-x-auto rounded-xl bg-background p-3 text-xs text-foreground">
            <code>{tool.command}</code>
          </pre>
        ) : null}
        <Separator />
        {tool.url ? (
          <Button asChild variant="secondary" className="mt-auto w-fit">
            <Link href={tool.url}>
              打开浏览器工具
              <ExternalLink className="h-4 w-4" />
            </Link>
          </Button>
        ) : (
          <div className="mt-auto flex items-center gap-2 text-sm text-muted">
            <TerminalSquare className="h-4 w-4" />
            在仓库根目录运行命令行脚本
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function ToolCatalog({ tools }: { tools: Tool[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("全部");

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchesCategory = category === "全部" || tool.category === category;
      const matchesKeyword =
        !keyword ||
        [tool.title, tool.description, tool.sourcePath, tool.command ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(keyword);
      return matchesCategory && matchesKeyword;
    });
  }, [tools, query, category]);

  return (
    <section className="grid gap-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 md:flex-row md:items-center md:justify-between">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索工具名称、描述或命令"
          className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:max-w-sm"
        />
        <div className="flex flex-wrap gap-2">
          {toolCategories.map((item) => (
            <Button
              key={item}
              size="sm"
              variant={category === item ? "default" : "outline"}
              onClick={() => setCategory(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted">没有匹配当前筛选条件的工具。</CardContent>
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </section>
  );
}
