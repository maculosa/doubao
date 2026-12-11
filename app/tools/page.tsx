import { ToolCatalog } from "@/components/tool-catalog";
import { tools } from "@/lib/tools";

export default function ToolsPage() {
  return (
    <section className="grid gap-6 py-8">
      <header className="grid gap-2">
        <h1 className="text-3xl font-bold tracking-tight">工具集</h1>
        <p className="text-muted">浏览器工具可直接打开；CLI 工具保留 Python 标准库实现，在仓库根目录按命令运行。</p>
      </header>
      <ToolCatalog tools={tools} />
    </section>
  );
}
