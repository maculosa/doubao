import { expect, test } from "nsh/test";
import { initialValues, tools } from "./index";

/** 为动态字段补齐当前模式所需的合法示例值。 */
const overrides: Record<string, Record<string, string | boolean>> = {
  "text-stats": { input: "hello" },
  "word-frequency": { input: "apple apple banana", top: "3", minLength: "1" },
  "text-case": { input: "Hello" },
  "json-formatter": { input: '{"a":1}', mode: "format", indent: "2" },
  "line-dedupe": { input: "a\na" },
  "line-sort": { input: "b\na" },
  "line-wrap": { input: "one two", width: "20", indent: "" },
  "line-number": { input: "a\nb", start: "1", width: "0" },
  "text-replace": { input: "a a", find: "a", replacement: "b", max: "0" },
  "line-filter": { input: "a\nb", find: "a" },
  "text-normalize": { input: " a " },
  "table-columns": { input: "name,age\nAlice,30", delimiter: ",", columns: "name", header: true },
  "table-row-filter": { input: "name,age\nAlice,30", delimiter: ",", column: "age", operator: "gte", target: "25", header: true },
  "number-stats": { input: "1,2,3", delimiter: "comma" },
  percentage: { mode: "of", number: "240", percent: "15" },
  "integer-inspector": { mode: "inspect", a: "24", b: "18" },
  "number-base": { number: "255", source: "10", target: "16" },
  "split-bill": { total: "10", tip: "0", people: "2", names: "" },
  base64: { input: "hello" },
  "url-codec": { input: "中文" },
  hash: { source: "text", algorithm: "sha256", text: "hello" },
  uuid: { count: "2" },
  color: { mode: "hex", hex: "#7c3aed" },
  "unit-converter": { category: "length", value: "1", from: "米", to: "千米" },
  "date-calculator": { mode: "diff", a: "2026-12-01", b: "2026-12-10" },
  "timestamp-converter": { mode: "from-time", timestamp: "1796917404", unit: "seconds" },
  "choice-picker": { mode: "pick", items: "a,b,c", seed: "42" },
};

test("所有通用工具都能用合法示例执行", async () => {
  for (const tool of tools) {
    if (tool.category === "repo" || !tool.run) continue;
    const values = { ...initialValues(tool), ...(overrides[tool.id] ?? {}) };
    try {
      const output = await tool.run(values, { attachments: {} });
      expect(output.text.length).toBeGreaterThan(0);
    } catch (error) {
      throw new Error(`${tool.id}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
});

test("仓库工具在不支持子进程的测试宿主中给出明确限制", async () => {
  const tool = tools.find((item) => item.id === "check-tools")!;
  await expect(tool.run!({ root: "/path/to/doubao" }, { attachments: {} }))
    .rejects.toThrow("桌面原生进程");
});

test("工具 id 与名称保持唯一", () => {
  expect(new Set(tools.map((tool) => tool.id)).size).toBe(tools.length);
  expect(new Set(tools.map((tool) => tool.name)).size).toBe(tools.length);
});
