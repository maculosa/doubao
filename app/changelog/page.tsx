import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { readDoc } from "@/lib/docs";

export default function ChangelogPage() {
  const changelog = readDoc("docs/changelog.md");

  return (
    <section className="grid gap-6 py-8">
      <header className="grid gap-2">
        <h1 className="text-3xl font-bold tracking-tight">变更记录</h1>
        <p className="text-muted">最近提交摘要和本轮改动说明以仓库变更记录为准。</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>docs/changelog.md</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="overflow-x-auto whitespace-pre-wrap break-words text-sm">{changelog}</pre>
        </CardContent>
      </Card>
    </section>
  );
}
