import { join } from "path";
import { run } from "process";
import { integerField } from "../core/inputs";
import { errorMessage, result, textValue, type ToolDefinition, type ToolValues } from "../core/types";

/** 仓库工具共用的根目录字段；用户明确指定后才读取该仓库。 */
function rootField() {
  return {
    key: "root",
    label: "仓库根目录",
    kind: "text" as const,
    defaultValue: "",
    placeholder: "/path/to/doubao",
    help: "请填写包含 tools/、web/ 与 docs/ 的仓库绝对路径。检查过程只读，不会删除或修改文件",
  };
}

/**
 * 运行原有 Python 只读检查器。
 * 桌面应用复用同一套 AST、链接和清单逻辑，避免两份报告规则漂移。
 * @param script tools/ 下的脚本文件名。
 * @param args 传给脚本的参数，根目录由本函数统一追加。
 * @param values 包含 root 的表单值。
 */
async function runRepositoryScript(script: string, args: string[], values: ToolValues) {
  const root = textValue(values, "root").trim();
  if (!root.startsWith("/") && !/^[A-Za-z]:[\\/]/u.test(root)) {
    throw new Error("请填写仓库根目录的绝对路径，例如 /Users/you/work/doubao");
  }
  try {
    const output = await run("python3", [join(root, "tools", script), ...args, "--root", root], { timeoutMs: 30_000 });
    if (output.code !== 0) throw new Error(output.stderr.trim() || output.stdout.trim() || "检查未通过");
    return result(output.stdout.trim());
  } catch (error) {
    const message = errorMessage(error);
    if (message.includes("ERR_FEATURE_UNAVAILABLE_ON_PLATFORM") || message.includes("available on desktop hosts")) {
      throw new Error("仓库检查需要桌面原生进程与 python3；其他工具仍可正常使用");
    }
    throw new Error(message.includes("ENOENT") ? "找不到 python3，请确认已安装 Python 3 并可从 PATH 启动" : message);
  }
}

export const repoTools: ToolDefinition[] = [
  {
    id: "check-tools", name: "工具一致性检查", category: "repo",
    description: "检查 README 引用、Python shebang 与语法", keywords: ["check", "AST", "维护"],
    fields: [rootField()],
    run: (values) => runRepositoryScript("check_tools.py", [], values),
  },
  {
    id: "cleanup-report", name: "清理报告", category: "repo",
    description: "检查失效本地链接和未引用文件，不删除任何内容", keywords: ["cleanup", "links", "维护"],
    fields: [rootField()],
    run: (values) => runRepositoryScript("cleanup_report.py", [], values),
  },
  {
    id: "dev-summary", name: "开发记录汇总", category: "repo",
    description: "统计工具文件并查看最近变更记录", keywords: ["summary", "changelog", "维护"],
    fields: [
      rootField(),
      { key: "limit", label: "最近记录条数", kind: "text", defaultValue: "3" },
      { key: "format", label: "输出格式", kind: "select", defaultValue: "text", options: [{ value: "text", label: "文本报告" }, { value: "json", label: "JSON" }] },
    ],
    run: (values) => {
      const limit = integerField(values, "limit", "记录条数", 1, 50);
      const args = ["--limit", String(limit)];
      if (textValue(values, "format") === "json") args.push("--json");
      return runRepositoryScript("dev_summary.py", args, values);
    },
  },
];
