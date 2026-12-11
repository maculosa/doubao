import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { readDoc } from "@/lib/docs";

export default function BoundariesPage() {
  const boundaries = readDoc("docs/usage-boundaries.md");

  return (
    <section className="grid gap-6 py-8">
      <header className="grid gap-2">
        <h1 className="text-3xl font-bold tracking-tight">使用边界</h1>
        <p className="text-muted">离线范围、数据凭证、输入输出限制和扩展约束。</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>docs/usage-boundaries.md</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="overflow-x-auto whitespace-pre-wrap break-words text-sm">{boundaries}</pre>
        </CardContent>
      </Card>
    </section>
  );
}
