import { ChecklistPanel } from "@/components/checklist-panel";

export default function ChecklistPage() {
  return (
    <section className="grid gap-6 py-8">
      <header className="grid gap-2">
        <h1 className="text-3xl font-bold tracking-tight">任务勾选</h1>
        <p className="text-muted">迁移自原始静态页面的本地状态切换示例。</p>
      </header>
      <ChecklistPanel />
    </section>
  );
}
