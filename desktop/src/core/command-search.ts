import { categories, tools } from "../tools";
import { isFuzzyMatch } from "./fuzzy-match";
import { searchPinyin } from "./search-pinyin";
import type { ToolCategory, ToolDefinition } from "./types";

/** 面板分组标识；展示名称由 UI 统一映射。 */
export type PaletteGroup = "primary" | "recent" | "all-tools" | "tools" | "pages" | "actions";

/** 面板命令类型，选中后由 App 分发，不在搜索层产生副作用。 */
export type PaletteAction =
  | "open-tool"
  | "home"
  | "stopwatch"
  | "toggle-theme"
  | "toggle-sidebar"
  | "toggle-favorite";

/** 供 UI 渲染和动作分发的命令描述。 */
export interface PaletteCommand {
  /** 全局唯一 id，带命名空间前缀。 */
  id: string;
  /** 主标题，同时参与名称匹配。 */
  label: string;
  /** 所属分组。 */
  group: PaletteGroup;
  /** 补充搜索词，不包含描述。 */
  keywords: string[];
  /** 仅工具命令具有的分类。 */
  category?: ToolCategory;
  /** 工具或页面的一句话说明。 */
  description?: string;
  /** 选中后执行的动作。 */
  action: PaletteAction;
  /** open-tool 与 toggle-favorite 对应的工具 id。 */
  toolId?: string;
}

/** 构造命令列表所需的当前应用状态；全部为只读快照。 */
export interface PaletteContext {
  favorites: readonly string[];
  recents: readonly string[];
  currentToolId: string | null;
  theme: "light" | "dark";
  sidebarCollapsed: boolean;
}

/** 个别自然语言说法无法由名称、旧命令和分类覆盖时，集中补充在这里。 */
const toolAliases: Record<string, string[]> = {
  "text-stats": ["字数统计", "字符数", "行数"],
  "word-frequency": ["词频", "高频词"],
  "text-case": ["大写", "小写", "标题大小写"],
  "json-formatter": ["json 格式化", "json 校验", "压缩 json"],
  "line-dedupe": ["去重", "重复行"],
  "line-sort": ["排序", "数字排序"],
  "line-wrap": ["换行", "自动换行"],
  "line-number": ["行号", "添加行号"],
  "text-replace": ["查找替换", "字面量替换"],
  "line-filter": ["保留行", "排除行", "grep"],
  "text-normalize": ["去空格", "空白清理"],
  "table-columns": ["csv 列", "提取列"],
  "table-row-filter": ["csv 筛选", "表格条件"],
  base64: ["base64 编码", "base64 解码"],
  "url-codec": ["url 编码", "url 解码", "百分号编码"],
  hash: ["md5", "sha1", "sha256", "摘要"],
  uuid: ["uuid", "guid", "随机 id"],
  color: ["十六进制颜色", "rgb 转 hex", "hsl"],
  "unit-converter": ["长度换算", "重量换算", "温度换算"],
  "date-calculator": ["日期间隔", "日期加减", "年龄计算"],
  "timestamp-converter": ["时间戳", "unix 时间", "日期转时间戳"],
  "choice-picker": ["抽签", "随机点名", "随机分组"],
  "split-bill": ["分账", "AA 记账", "小费分摊"],
  percentage: ["百分比", "变化率", "占比"],
  "integer-inspector": ["质数", "因数", "最大公约数", "最小公倍数"],
  "number-base": ["进制", "二进制", "十六进制"],
  "number-stats": ["平均值", "中位数", "求和"],
  "check-tools": ["工具检查", "一致性"],
  "cleanup-report": ["失效链接", "未引用文件", "清理检查"],
  "dev-summary": ["开发记录", "变更统计", "提交摘要"],
};

const categoryNames = new Map(categories.map((category) => [category.id, category.name]));

/** 已规范化的搜索字段；等级含义与设计文档的匹配表一致。 */
interface SearchField {
  value: string;
  prefixRank: number;
  containsRank: number;
  /** 是否允许对该字段执行轻量容错；描述和分类不参与。 */
  fuzzy?: boolean;
  /** 拼音字段使用去除空白的查询形式。 */
  pinyin?: boolean;
}

/** 拼音全拼与首字母字段，等级排在所有字面命中之后。 */
const pinyinRanks = { prefix: 6, contains: 7 } as const;

/** 静态工具的只读搜索索引，不随查询或偏好变化。 */
interface IndexedTool {
  tool: ToolDefinition;
  order: number;
  name: string;
  fields: SearchField[];
  command: PaletteCommand;
}

/** 每轮查询重建的偏好索引，避免在排序比较中反复线性查找。 */
interface ToolPreferences {
  favorites: Set<string>;
  recents: Map<string, number>;
}

/**
 * 规范化查询和索引文本。
 * @param value 原始文本。
 * @returns 小写、去除首尾空白并压缩连续空白后的文本。
 */
function normalize(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, " ");
}

/**
 * 创建并规范化一个搜索字段。
 * @param value 原始字段值。
 * @param prefixRank 前缀命中等级。
 * @param containsRank 包含命中等级。
 * @returns 空字段返回 null，否则返回可复用的索引字段。
 */
function searchField(value: string, prefixRank: number, containsRank: number, fuzzy = false): SearchField | null {
  const normalized = normalize(value);
  return normalized ? { value: normalized, prefixRank, containsRank, fuzzy } : null;
}

/**
 * 计算已规范化字段的匹配等级。
 * @param query 已规范化的非空查询。
 * @param field 预构建字段。
 * @returns 未命中返回 null，否则返回越小越优的等级。
 */
function fieldRank(query: string, field: SearchField): number | null {
  if (field.value.startsWith(query)) return field.prefixRank;
  if (field.value.includes(query)) return field.containsRank;
  return null;
}

/**
 * 追加一段中文文案的全拼和首字母索引。
 * @param fields 目标字段集合。
 * @param value 与生成拼音表完全一致的原始文案。
 */
function addPinyinFields(fields: SearchField[], value: string): void {
  const pinyin = searchPinyin[value];
  if (!pinyin) return;
  for (const normalized of [...pinyin[0], pinyin[1]]) {
    if (!normalized) continue;
    fields.push({
      value: normalized,
      prefixRank: pinyinRanks.prefix,
      containsRank: pinyinRanks.contains,
      fuzzy: true,
      pinyin: true,
    });
  }
}

/**
 * 生成工具命令。
 * @param tool 工具定义。
 * @returns 默认位于工具搜索结果组的命令；空查询分组在输出时覆盖。
 */
function toolCommand(tool: ToolDefinition): PaletteCommand {
  return {
    id: `tool:${tool.id}`,
    label: tool.name,
    group: "tools",
    keywords: [...(tool.keywords ?? []), ...(toolAliases[tool.id] ?? []), categoryNames.get(tool.category) ?? "", tool.id],
    category: tool.category,
    description: tool.description,
    action: "open-tool",
    toolId: tool.id,
  };
}

/**
 * 将工具定义转换为一次性构建的搜索索引。
 * @param tool 工具定义。
 * @param order 注册表原始顺序，作为最终稳定排序条件。
 * @returns 包含规范化名称、全部字段和展示命令的索引项。
 */
function indexTool(tool: ToolDefinition, order: number): IndexedTool {
  const fields: SearchField[] = [];
  const add = (value: string, prefixRank: number, containsRank: number, fuzzy = false) => {
    const field = searchField(value, prefixRank, containsRank, fuzzy);
    if (field) fields.push(field);
  };

  add(tool.name, 1, 3, true);
  // 中英混排名称中的 ASCII 词单独参与容错，避免整段拼音长度掩盖一个字母错误。
  for (const word of tool.name.match(/[a-z0-9]+/gi) ?? []) add(word, 2, 4, true);
  addPinyinFields(fields, tool.name);
  for (const keyword of [tool.id, ...(tool.keywords ?? [])]) {
    add(keyword, 2, 4, true);
    addPinyinFields(fields, keyword);
  }

  const category = categoryNames.get(tool.category);
  if (category) {
    add(category, 4, 4);
    addPinyinFields(fields, category);
  }
  for (const alias of toolAliases[tool.id] ?? []) {
    add(alias, 4, 4, true);
    addPinyinFields(fields, alias);
  }
  add(tool.description, 5, 5);

  return { tool, order, name: normalize(tool.name), fields, command: toolCommand(tool) };
}

const toolIndex: IndexedTool[] = tools.map(indexTool);
const indexedToolIds = new Set(toolIndex.map((entry) => entry.tool.id));

/**
 * 建立本轮查询使用的偏好索引。
 * 重复 id 与旧 Array.indexOf 一样，只采用第一次出现的位置。
 * @param context 当前收藏和最近使用快照。
 * @returns 常数时间复杂度的收藏集合与最近位置表。
 */
function indexPreferences(context: PaletteContext): ToolPreferences {
  const recents = new Map<string, number>();
  context.recents.forEach((toolId, index) => {
    if (!recents.has(toolId)) recents.set(toolId, index);
  });
  return { favorites: new Set(context.favorites), recents };
}

/**
 * 计算工具的最佳匹配等级。
 * @param entry 预构建工具索引项。
 * @param query 已规范化的非空查询。
 * @returns 0–5 的匹配等级；所有字段均未命中时返回 null。
 */
function toolMatchRank(entry: IndexedTool, query: string): number | null {
  if (entry.name === query) return 0;
  const compactQuery = query.replace(/\s+/g, "");

  let best: number | null = null;
  for (const field of entry.fields) {
    const rank = fieldRank(field.pinyin ? compactQuery : query, field);
    if (rank !== null && (best === null || rank < best)) best = rank;
  }
  if (best !== null) return best;

  // 只有完全没有字面/拼音命中时才容错，避免拼写近似项排在精确结果之前。
  for (const field of entry.fields) {
    if (!field.fuzzy) continue;
    if (isFuzzyMatch(compactQuery, field.value)) return 8;
  }
  return null;
}

/**
 * 比较工具的收藏、最近使用和注册表顺序。
 * @param left 左侧索引项。
 * @param right 右侧索引项。
 * @param preferences 本轮查询的偏好索引。
 * @returns 负数表示 left 靠前，正数表示 right 靠前。
 */
function compareTools(left: IndexedTool, right: IndexedTool, preferences: ToolPreferences): number {
  const leftFavorite = preferences.favorites.has(left.tool.id) ? 0 : 1;
  const rightFavorite = preferences.favorites.has(right.tool.id) ? 0 : 1;
  if (leftFavorite !== rightFavorite) return leftFavorite - rightFavorite;

  const leftRecent = preferences.recents.get(left.tool.id) ?? -1;
  const rightRecent = preferences.recents.get(right.tool.id) ?? -1;
  if ((leftRecent === -1) !== (rightRecent === -1)) return leftRecent === -1 ? 1 : -1;
  if (leftRecent !== rightRecent) return leftRecent - rightRecent;

  return left.order - right.order;
}

/**
 * 创建页面与全局动作。
 * @param context 当前状态，用于动态标题和收藏可用性。
 * @returns 按固定优先级排列的命令；当前无真实工具时不返回收藏动作。
 */
function globalCommands(context: PaletteContext): PaletteCommand[] {
  const commands: PaletteCommand[] = [
    {
      id: "page:home", label: "工具总览", group: "pages", action: "home",
      keywords: ["首页", "home", "overview"], description: "浏览全部分类和常用工具",
    },
    {
      id: "page:stopwatch", label: "离线秒表", group: "pages", action: "stopwatch",
      keywords: ["计时", "计时器", "stopwatch", "timer"], description: "本地正计时与暂停",
    },
    {
      id: "action:theme",
      label: context.theme === "dark" ? "切换为浅色模式" : "切换为深色模式",
      group: "actions", action: "toggle-theme",
      keywords: ["外观", "主题", "深色", "浅色", "dark", "light", "theme"],
    },
    {
      id: "action:sidebar",
      label: context.sidebarCollapsed ? "展开侧边栏" : "收起侧边栏",
      group: "actions", action: "toggle-sidebar",
      keywords: ["侧栏", "侧边栏", "sidebar", "collapse"],
    },
  ];

  if (context.currentToolId && indexedToolIds.has(context.currentToolId)) {
    const favorite = context.favorites.includes(context.currentToolId);
    commands.push({
      id: "action:favorite",
      label: favorite ? "取消收藏当前工具" : "收藏当前工具",
      group: "actions",
      action: "toggle-favorite",
      toolId: context.currentToolId,
      keywords: ["收藏", "取消收藏", "星标", "favorite", "star"],
    });
  }

  return commands;
}

/**
 * 计算页面和动作的匹配等级。
 * @param command 全局命令。
 * @param query 已规范化的查询。
 * @returns 匹配等级；未命中时返回 null。
 */
function globalMatchRank(command: PaletteCommand, query: string): number | null {
  const name = normalize(command.label);
  if (name === query) return 0;
  const fields: SearchField[] = [];
  const add = (value: string, prefixRank: number, containsRank: number, fuzzy = false) => {
    const field = searchField(value, prefixRank, containsRank, fuzzy);
    if (field) fields.push(field);
  };

  add(command.label, 1, 3, true);
  for (const word of command.label.match(/[a-z0-9]+/gi) ?? []) add(word, 2, 4, true);
  addPinyinFields(fields, command.label);
  for (const keyword of command.keywords) {
    add(keyword, 2, 4, true);
    addPinyinFields(fields, keyword);
  }
  if (command.description) add(command.description, 5, 5);

  const compactQuery = query.replace(/\s+/g, "");
  let best: number | null = null;
  for (const field of fields) {
    const rank = fieldRank(field.pinyin ? compactQuery : query, field);
    if (rank !== null && (best === null || rank < best)) best = rank;
  }
  if (best !== null) return best;

  for (const field of fields) {
    if (field.fuzzy && isFuzzyMatch(compactQuery, field.value)) return 8;
  }
  return null;
}

/**
 * 构建命令面板的受控列表。
 *
 * 空查询展示全局动作、最多 5 个收藏/最近工具和其余工具；非空查询展示全部
 * 匹配工具，再展示页面和动作。调用方应设置 filterable=false，避免二次过滤
 * 破坏这里的匹配等级与同分排序。
 *
 * @param rawQuery 用户原始输入。
 * @param context 当前收藏、最近使用、页面和外观状态。
 * @returns 已按分组和优先级排列的命令；任何状态下 id 均唯一。
 */
export function buildPaletteCommands(rawQuery: string, context: PaletteContext): PaletteCommand[] {
  const query = normalize(rawQuery);
  const globals = globalCommands(context);
  const preferences = indexPreferences(context);

  if (!query) {
    const recent = toolIndex
      .filter((entry) => preferences.favorites.has(entry.tool.id) || preferences.recents.has(entry.tool.id))
      .sort((left, right) => compareTools(left, right, preferences))
      .slice(0, 5);
    const recentIds = new Set(recent.map((entry) => entry.tool.id));
    const remaining = toolIndex.filter((entry) => !recentIds.has(entry.tool.id));

    return [
      ...globals.map((command) => ({ ...command, group: "primary" as const })),
      ...recent.map((entry) => ({ ...entry.command, group: "recent" as const })),
      ...remaining.map((entry) => ({ ...entry.command, group: "all-tools" as const })),
    ];
  }

  const matchedTools = toolIndex
    .map((entry) => ({ entry, rank: toolMatchRank(entry, query) }))
    .filter((candidate): candidate is { entry: IndexedTool; rank: number } => candidate.rank !== null)
    .sort((left, right) => {
      if (left.rank !== right.rank) return left.rank - right.rank;
      return compareTools(left.entry, right.entry, preferences);
    })
    .map((candidate) => candidate.entry.command);

  const matchedGlobals = globals
    .map((command, index) => ({ command, index, rank: globalMatchRank(command, query) }))
    .filter((entry): entry is { command: PaletteCommand; index: number; rank: number } => entry.rank !== null)
    .sort((left, right) => left.rank - right.rank || left.index - right.index);

  const pages = matchedGlobals
    .filter((entry) => entry.command.action === "home" || entry.command.action === "stopwatch")
    .map((entry) => ({ ...entry.command, group: "pages" as const }));
  const actions = matchedGlobals
    .filter((entry) => entry.command.action !== "home" && entry.command.action !== "stopwatch")
    .map((entry) => ({ ...entry.command, group: "actions" as const }));

  return [...matchedTools, ...pages, ...actions];
}
