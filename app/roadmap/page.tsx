import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { readDoc } from "@/lib/docs";

export default function RoadmapPage() {
  const roadmap = readDoc("docs/roadmap.md");

  return (
    <section className="grid gap-6 py-8">
      <header className="grid gap-2">
        <h1 className="text-3xl font-bold tracking-tight">推进路线</h1>
        <p className="text-muted">路线图从仓库文档读取，保持与自主迭代记录一致。</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>docs/roadmap.md</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="overflow-x-auto whitespace-pre-wrap break-words text-sm">{roadmap}</pre>
        </CardContent>
      </Card>
    </section>
  );
}
