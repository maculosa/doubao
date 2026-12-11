import Link from "next/link";
import { ArrowRight, FolderGit2, Lightbulb, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { tools } from "@/lib/tools";

const insights = [
  {
    icon: Wrench,
    title: "能做什么",
    description: "页面原型、可复用组件、小工具、命令行脚本、自动化示例和配套说明文档。",
  },
  {
    icon: Lightbulb,
    title: "为什么做",
    description: "把零散时间沉淀为可展示的成果；小步提交便于回顾演进过程，也更容易发现和修正问题。",
  },
  {
    icon: FolderGit2,
    title: "怎么做",
    description: "先看路线图，选择最小且安全的待办项；完成代码或文档后记录本轮决策与变更，再提交到 main。",
  },
];

export default function HomePage() {
  const browserTools = tools.filter((tool) => tool.runtime === "browser").length;
  const cliTools = tools.length - browserTools;

  return (
    <section className="grid gap-8 py-8">
      <Card className="border-primary/10 bg-surface">
        <CardHeader className="gap-4 p-8">
          <p className="text-sm font-semibold text-primary">React · Next.js · shadcn UI</p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
            把持续思考变成可运行的小改动
          </h1>
          <CardDescription className="max-w-2xl text-base">
            这个仓库围绕前端页面、交互原型、实用脚本和示例文档持续迭代。每一轮先判断项目能解决什么问题、为什么值得做、最小可行方案是什么，再动手完成一个安全、可阅读、可运行的改动。
          </CardDescription>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/tools">
                浏览工具集
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/roadmap">查看推进路线</Link>
            </Button>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-5 md:grid-cols-3">
        {insights.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <item.icon className="h-6 w-6 text-primary" />
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>{tools.length}</CardTitle>
            <CardDescription>当前收录工具总数</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{browserTools}</CardTitle>
            <CardDescription>可直接在浏览器打开的工具</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{cliTools}</CardTitle>
            <CardDescription>Python 标准库命令行工具</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </section>
  );
}
