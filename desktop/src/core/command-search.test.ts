import { expect, test } from "nsh/test";
import { buildPaletteCommands, type PaletteContext } from "./command-search";
import { tools } from "../tools";

/** 测试使用的最小状态；默认不在首页显示当前工具收藏动作。 */
function context(overrides: Partial<PaletteContext> = {}): PaletteContext {
  return {
    favorites: [],
    recents: [],
    currentToolId: null,
    theme: "light",
    sidebarCollapsed: false,
    ...overrides,
  };
}

/** 提取命令 id，便于精确比较顺序。 */
function ids(query: string, state: PaletteContext): string[] {
  return buildPaletteCommands(query, state).map((command) => command.id);
}

test("命令搜索匹配名称、关键词、分类、别名和描述", () => {
  expect(ids("json", context())).toContain("tool:json-formatter");
  expect(ids("timestamp", context())).toContain("tool:timestamp-converter");
  const categoryResults = ids("日期与随机", context());
  for (const id of ["tool:date-calculator", "tool:timestamp-converter", "tool:choice-picker"]) {
    expect(categoryResults).toContain(id);
  }
  expect(ids("高频词", context())).toContain("tool:word-frequency");
  expect(ids("UTF-8 字节", context())).toContain("tool:text-stats");
});

test("查询规范化后支持名称完全匹配", () => {
  const commands = buildPaletteCommands("  JSON   格式化 ", context());
  expect(commands[0]?.id).toBe("tool:json-formatter");
  expect(commands[0]?.group).toBe("tools");
});

test("名称前缀优先于描述兜底", () => {
  const results = ids("日期", context());
  expect(results[0]).toBe("tool:date-calculator");
  expect(results).toContain("tool:timestamp-converter");
  expect(results.indexOf("tool:date-calculator")).toBeLessThan(results.indexOf("tool:timestamp-converter"));
});

test("同等级先比较收藏，再比较最近使用", () => {
  const commands = buildPaletteCommands("文本", context({
    favorites: ["line-wrap"],
    recents: ["line-sort"],
  }));
  const toolIds = commands.filter((command) => command.group === "tools").map((command) => command.toolId);
  expect(toolIds[0]).toBe("line-wrap");
  expect(toolIds.indexOf("line-sort")).toBeLessThan(toolIds.indexOf("text-stats"));
});

test("空查询只把最多五个收藏或最近工具放在优先组并去重", () => {
  const recentIds = [
    "text-stats", "json-formatter", "line-sort", "percentage",
    "base64", "uuid", "color", "timestamp-converter",
  ];
  const commands = buildPaletteCommands("", context({ recents: recentIds }));
  const recent = commands.filter((command) => command.group === "recent").map((command) => command.toolId);
  const allTools = commands.filter((command) => command.group === "all-tools").map((command) => command.toolId);

  expect(recent).toEqual(recentIds.slice(0, 5));
  for (const toolId of recent) expect(allTools).not.toContain(toolId);
  expect(allTools).toContain("uuid");
  expect(new Set(commands.map((command) => command.id)).size).toBe(commands.length);
});

test("空查询的收藏优先于最近顺序", () => {
  const commands = buildPaletteCommands("", context({
    favorites: ["base64"],
    recents: ["json-formatter", "base64"],
  }));
  const recent = commands.filter((command) => command.group === "recent").map((command) => command.toolId);
  expect(recent.slice(0, 2)).toEqual(["base64", "json-formatter"]);
});

test("非空查询不受五个常用工具名额限制且不重复分组", () => {
  const commands = buildPaletteCommands("文本", context({ recents: ["text-stats"] }));
  const matching = commands.filter((command) => command.action === "open-tool");
  expect(matching.length).toBeGreaterThan(5);
  expect(matching.filter((command) => command.group !== "tools")).toHaveLength(0);
  expect(new Set(commands.map((command) => command.id)).size).toBe(commands.length);
});

test("页面和全局动作可检索，收藏动作取决于当前真实工具", () => {
  expect(ids("秒表", context())).toContain("page:stopwatch");
  expect(ids("侧栏", context())).toContain("action:sidebar");
  expect(ids("收藏当前工具", context({ currentToolId: null }))).not.toContain("action:favorite");
  expect(ids("收藏当前工具", context({ currentToolId: "stopwatch" }))).not.toContain("action:favorite");

  const current = buildPaletteCommands("收藏", context({ currentToolId: "text-stats", favorites: ["text-stats"] }));
  const favorite = current.find((command) => command.id === "action:favorite");
  expect(favorite?.label).toBe("取消收藏当前工具");
  expect(favorite?.toolId).toBe("text-stats");
});

test("动态动作标题反映主题和侧栏状态", () => {
  const commands = buildPaletteCommands("", context({ theme: "dark", sidebarCollapsed: true }));
  expect(commands.find((command) => command.id === "action:theme")?.label).toBe("切换为浅色模式");
  expect(commands.find((command) => command.id === "action:sidebar")?.label).toBe("展开侧边栏");
});

test("无匹配时返回空列表，不生成占位命令", () => {
  expect(buildPaletteCommands("不存在的工具 xyz", context())).toEqual([]);
});

test("纯空白查询等同空查询，英文关键词忽略大小写和连续空白", () => {
  expect(ids(" \t\n ", context())).toEqual(ids("", context()));
  expect(ids("  JSON\t 格式化 ", context())).toEqual(ids("json 格式化", context()));
  expect(ids("BASE64", context())[0]).toBe("tool:base64");
});

test("未知和重复偏好 id 不影响有效工具排序或命令唯一性", () => {
  const state = context({
    favorites: ["missing-tool", "base64", "base64"],
    recents: ["unknown", "json-formatter", "json-formatter", "text-stats"],
  });
  const commands = buildPaletteCommands("", state);
  const recent = commands.filter((command) => command.group === "recent").map((command) => command.toolId);

  expect(recent.slice(0, 3)).toEqual(["base64", "json-formatter", "text-stats"]);
  expect(new Set(commands.map((command) => command.id)).size).toBe(commands.length);
});

test("收藏和最近使用变化在后续查询立即生效，不使用陈旧缓存", () => {
  const initial = context({ recents: ["line-sort"] });
  expect(ids("文本", initial).indexOf("tool:line-sort")).toBeLessThan(ids("文本", initial).indexOf("tool:text-stats"));

  const favorited = { ...initial, favorites: ["text-stats"] };
  const results = ids("文本", favorited);
  expect(results[0]).toBe("tool:text-stats");

  const cleared = { ...favorited, favorites: [], recents: [] };
  const reset = ids("文本", cleared);
  expect(reset.indexOf("tool:line-sort")).toBeGreaterThan(ids("文本", cleared).indexOf("tool:text-stats"));
});

test("每个注册工具都可由名称命中且空查询不产生幽灵命令", () => {
  for (const tool of tools) {
    const results = buildPaletteCommands(tool.name, context());
    expect(results[0]?.id).toBe(`tool:${tool.id}`);
  }

  // 通过完整空查询结果反查索引覆盖；未知别名 id 不应产生幽灵命令。
  const allIds = new Set(ids("", context()));
  expect(allIds.size).toBe(tools.length + 4);
});

test("全拼和首字母可找到工具，拼音前缀优先于包含", () => {
  expect(ids("wenbentongji", context())[0]).toBe("tool:text-stats");
  expect(ids("wbtj", context())[0]).toBe("tool:text-stats");
  expect(ids("scdqgj", context({ currentToolId: "text-stats" }))).toContain("action:favorite");
  expect(ids("lxmb", context())).toContain("page:stopwatch");

  const results = ids("tj", context());
  expect(results.indexOf("tool:text-stats")).toBeGreaterThanOrEqual(0);
});

test("多音字兼容行与重的常见业务读音", () => {
  expect(ids("quchong", context())).toContain("tool:line-dedupe");
  expect(ids("quzhong", context())).toContain("tool:line-dedupe");
  expect(ids("wenbenxing", context())).toContain("tool:line-filter");
  expect(ids("wenbenhang", context())).toContain("tool:line-filter");
});

test("轻量容错可纠正英文关键词和拼音小错误", () => {
  expect(ids("jsno", context())).toContain("tool:json-formatter");
  expect(ids("timestam", context())).toContain("tool:timestamp-converter");
  expect(ids("wenbentongj", context())).toContain("tool:text-stats");
});

test("字面结果优先于拼音，拼音结果优先于容错结果", () => {
  const literal = buildPaletteCommands("文本", context());
  expect(literal[0]?.id).toBe("tool:text-stats");

  const fuzzy = buildPaletteCommands("jsno", context());
  expect(fuzzy[0]?.id).toBe("tool:json-formatter");
  expect(fuzzy[0]?.group).toBe("tools");
});

test("严重拼错和无规律首字母不会产生泛匹配", () => {
  expect(ids("zzzzzz", context())).toEqual([]);
  expect(ids("qwxz", context())).toEqual([]);
});
