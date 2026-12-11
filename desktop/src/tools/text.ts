import { integerField, sourceText } from "../core/inputs";
import {
  changeCase,
  dedupeLines,
  extractTableColumns,
  filterLines,
  filterTableRows,
  normalizeLines,
  numberLines,
  replaceLiteral,
  serializeTable,
  sortLines,
  splitLines,
  textStats,
  wordFrequency,
  wrapText,
} from "../core/text";
import { boolValue, result, textValue, type ToolDefinition, type ToolField, type ToolValues } from "../core/types";

/** 多行输入与文件选择共用字段。 */
function inputField(defaultValue = ""): ToolField {
  return {
    key: "input", label: "输入文本", kind: "textarea", minHeight: "lg",
    defaultValue, fileMode: "text", help: "可直接粘贴，或选择本地 UTF-8 文本文件",
  };
}

/** 读取文本或所选 UTF-8 文件。 */
function input(values: ToolValues, context: Parameters<NonNullable<ToolDefinition["run"]>>[1]) {
  return sourceText(values, context);
}

/** 文本统计：输出原 CLI 的五个指标。 */
function runStats(values: ToolValues, context: Parameters<NonNullable<ToolDefinition["run"]>>[1]) {
  const stats = textStats(input(values, context));
  const labels: Array<[keyof typeof stats, string]> = [
    ["lines", "行数"], ["words", "单词数"], ["characters", "字符数"],
    ["nonWhitespace", "非空白字符数"], ["utf8Bytes", "UTF-8 字节数"],
  ];
  const metrics = labels.map(([key, label]) => ({ label, value: String(stats[key]) }));
  return result(labels.map(([key, label]) => `${label}: ${stats[key]}`).join("\n"), metrics);
}

/** 词频统计，top 限制展示数量而不影响完整计数。 */
function runWords(values: ToolValues, context: Parameters<NonNullable<ToolDefinition["run"]>>[1]) {
  const top = integerField(values, "top", "展示数量", 1);
  const minLength = integerField(values, "minLength", "最短片段", 0);
  const words = wordFrequency(input(values, context), boolValue(values, "keepCase"), minLength);
  const sorted = textValue(values, "sort") === "alpha"
    ? words.sort(([a], [b]) => a.localeCompare(b))
    : words;
  if (!sorted.length) return result("没有符合条件的文本片段。");
  return result(sorted.slice(0, top).map(([word, count], index) => `${index + 1}. ${word}: ${count}`).join("\n"));
}

/** JSON 格式化、压缩和校验；键排序递归处理所有对象。 */
function sortJson(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortJson);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value as Record<string, unknown>)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, child]) => [key, sortJson(child)]));
  }
  return value;
}

function runJson(values: ToolValues, context: Parameters<NonNullable<ToolDefinition["run"]>>[1]) {
  const source = input(values, context);
  if (!source.trim()) throw new Error("请输入或选择 JSON 内容");
  let parsed: unknown;
  try {
    parsed = JSON.parse(source);
  } catch (error) {
    throw new Error(`JSON 解析失败：${error instanceof Error ? error.message : "请检查逗号、引号和括号"}`);
  }
  if (boolValue(values, "sortKeys")) parsed = sortJson(parsed);
  const mode = textValue(values, "mode");
  if (mode === "validate") return result("JSON 有效");
  if (mode === "minify") return result(JSON.stringify(parsed));
  const indent = integerField(values, "indent", "缩进", 0, 4);
  if (![0, 2, 4].includes(indent)) throw new Error("缩进只能选择 0、2 或 4");
  return result(JSON.stringify(parsed, null, indent));
}

/** 表格分隔符映射。 */
const DELIMITERS = [
  { value: ",", label: "逗号（CSV）" },
  { value: "\t", label: "制表符（TSV）" },
  { value: "|", label: "竖线（管道）" },
];

/** 根据表格工具选项序列化输出。 */
function tableOutput(rows: string[][], delimiter: string, tsv = false) {
  return result(serializeTable(rows, tsv ? "\t" : delimiter));
}

export const textTools: ToolDefinition[] = [
  {
    id: "text-stats", name: "文本统计", category: "text",
    description: "统计行数、单词、字符、非空白字符和 UTF-8 字节", keywords: ["stats", "字数"],
    fields: [inputField("Hello doubao")], example: { input: "Hello doubao\n你好，世界" }, run: runStats,
  },
  {
    id: "word-frequency", name: "词频统计", category: "text",
    description: "统计连续字母、数字或汉字片段，支持 Top N", keywords: ["word", "词频"],
    fields: [
      inputField("apple banana apple orange banana apple"),
      { key: "top", label: "展示前 N 项", kind: "text", defaultValue: "10" },
      { key: "minLength", label: "最短片段长度", kind: "text", defaultValue: "1" },
      { key: "keepCase", label: "保留大小写", kind: "switch", defaultValue: false },
      { key: "sort", label: "排序方式", kind: "select", defaultValue: "count", options: [{ value: "count", label: "出现次数" }, { value: "alpha", label: "片段名称" }] },
    ],
    example: { input: "apple banana apple orange banana apple", top: "3", minLength: "4" }, run: runWords,
  },
  {
    id: "text-case", name: "大小写转换", category: "text",
    description: "大写、小写、标题、句首和大小写互换", keywords: ["case", "upper", "lower"],
    fields: [
      { key: "mode", label: "转换方式", kind: "select", defaultValue: "upper", options: [{ value: "upper", label: "全部大写" }, { value: "lower", label: "全部小写" }, { value: "title", label: "标题格式" }, { value: "capitalize", label: "句首大写，其余小写" }, { value: "swap", label: "大小写互换" }] },
      inputField("Hello Doubao"),
    ], run: (values, context) => result(changeCase(input(values, context), textValue(values, "mode"))),
  },
  {
    id: "json-formatter", name: "JSON 格式化", category: "text",
    description: "格式化、压缩、校验 JSON，可递归排序键名", keywords: ["json", "format", "校验"],
    fields: [
      { key: "mode", label: "操作", kind: "select", defaultValue: "format", options: [{ value: "format", label: "格式化" }, { value: "minify", label: "压缩单行" }, { value: "validate", label: "仅校验" }] },
      { key: "indent", label: "缩进空格", kind: "select", defaultValue: "2", options: [{ value: "2", label: "2 空格" }, { value: "4", label: "4 空格" }, { value: "0", label: "0 空格" }] },
      { key: "sortKeys", label: "按键名排序", kind: "switch", defaultValue: false },
      inputField('{"b":2,"a":1}'),
    ], run: runJson,
  },
  {
    id: "line-dedupe", name: "文本行去重", category: "text",
    description: "按首次出现顺序去重，可忽略大小写和行首尾空白", keywords: ["dedupe", "unique"],
    fields: [
      inputField("apple\nbanana\napple"),
      { key: "trim", label: "去除行首尾空白", kind: "switch", defaultValue: false },
      { key: "ignoreCase", label: "比较时忽略大小写", kind: "switch", defaultValue: false },
      { key: "keepEmpty", label: "保留空行", kind: "switch", defaultValue: false },
    ], run: (values, context) => result(dedupeLines(input(values, context), {
      trim: boolValue(values, "trim"), ignoreCase: boolValue(values, "ignoreCase"), keepEmpty: boolValue(values, "keepEmpty"),
    }).join("\n")),
  },
  {
    id: "line-sort", name: "文本行排序", category: "text",
    description: "普通或数值排序，支持逆序、去重和忽略大小写", keywords: ["sort", "排序"],
    fields: [
      inputField("10\n2\n1"),
      { key: "numeric", label: "按数值排序", kind: "switch", defaultValue: false },
      { key: "reverse", label: "逆序", kind: "switch", defaultValue: false },
      { key: "ignoreCase", label: "忽略大小写", kind: "switch", defaultValue: false },
      { key: "unique", label: "排序前去重", kind: "switch", defaultValue: false },
      { key: "trim", label: "去除行首尾空白", kind: "switch", defaultValue: false },
      { key: "keepEmpty", label: "保留空行", kind: "switch", defaultValue: false },
    ], run: (values, context) => result(sortLines(input(values, context), {
      numeric: boolValue(values, "numeric"), reverse: boolValue(values, "reverse"),
      ignoreCase: boolValue(values, "ignoreCase"), unique: boolValue(values, "unique"),
      trim: boolValue(values, "trim"), keepEmpty: boolValue(values, "keepEmpty"),
    }).join("\n")),
  },
  {
    id: "line-wrap", name: "文本行换行", category: "text",
    description: "按字符宽度换行，支持自定义缩进和保留空行", keywords: ["wrap", "换行"],
    fields: [
      inputField("long text here"),
      { key: "width", label: "每行最大字符数", kind: "text", defaultValue: "30" },
      { key: "indent", label: "行首缩进", kind: "text", defaultValue: "" },
      { key: "keepEmpty", label: "保留空行", kind: "switch", defaultValue: false },
    ], run: (values, context) => {
      const width = integerField(values, "width", "行宽", 1);
      return result(wrapText(input(values, context), width, textValue(values, "indent"), boolValue(values, "keepEmpty")).join("\n"));
    },
  },
  {
    id: "line-number", name: "文本行编号", category: "text",
    description: "添加连续行号，可设置起始值、宽度和跳过空行", keywords: ["number", "编号"],
    fields: [
      inputField("banana\napple\ncherry"),
      { key: "start", label: "起始编号", kind: "text", defaultValue: "1" },
      { key: "width", label: "编号列宽度", kind: "text", defaultValue: "0", help: "0 表示按最大编号自动适配" },
      { key: "skipEmpty", label: "跳过空行", kind: "switch", defaultValue: false },
    ], run: (values, context) => {
      const start = integerField(values, "start", "起始编号", 1);
      const width = integerField(values, "width", "编号宽度", 0);
      return result(numberLines(input(values, context), start, width, boolValue(values, "skipEmpty")).join("\n"));
    },
  },
  {
    id: "text-replace", name: "文本替换", category: "text",
    description: "按字面量查找替换，不把特殊字符当作正则", keywords: ["replace", "替换"],
    fields: [
      inputField("apple apple"),
      { key: "find", label: "查找内容", kind: "text", defaultValue: "apple" },
      { key: "replacement", label: "替换为", kind: "text", defaultValue: "banana" },
      { key: "ignoreCase", label: "忽略大小写", kind: "switch", defaultValue: false },
      { key: "max", label: "最大替换次数", kind: "text", defaultValue: "0", help: "0 表示替换全部" },
    ], run: (values, context) => {
      const max = integerField(values, "max", "最大替换次数", 0);
      return result(replaceLiteral(input(values, context), textValue(values, "find"), textValue(values, "replacement"), boolValue(values, "ignoreCase"), max));
    },
  },
  {
    id: "line-filter", name: "文本行过滤", category: "text",
    description: "按包含、前缀或后缀保留/排除文本行", keywords: ["filter", "grep", "过滤"],
    fields: [
      inputField("info ready\nerror failed\ndebug hidden"),
      { key: "find", label: "匹配内容", kind: "text", defaultValue: "error" },
      { key: "match", label: "匹配方式", kind: "select", defaultValue: "contains", options: [{ value: "contains", label: "包含" }, { value: "starts-with", label: "行首前缀" }, { value: "ends-with", label: "行尾后缀" }] },
      { key: "invert", label: "反向排除匹配行", kind: "switch", defaultValue: false },
      { key: "ignoreCase", label: "忽略大小写", kind: "switch", defaultValue: false },
      { key: "trim", label: "去除行首尾空白", kind: "switch", defaultValue: false },
      { key: "keepEmpty", label: "保留空行", kind: "switch", defaultValue: false },
    ], run: (values, context) => result(filterLines(input(values, context), {
      find: textValue(values, "find"), match: textValue(values, "match") as "contains" | "starts-with" | "ends-with",
      invert: boolValue(values, "invert"), ignoreCase: boolValue(values, "ignoreCase"),
      trim: boolValue(values, "trim"), keepEmpty: boolValue(values, "keepEmpty"),
    }).join("\n")),
  },
  {
    id: "text-normalize", name: "空白规范化", category: "text",
    description: "去除行首尾空白、压缩连续空白并处理空行", keywords: ["trim", "normalize"],
    fields: [
      inputField("  apple  \nbanana   banana"),
      { key: "trim", label: "去除行首尾空白", kind: "switch", defaultValue: false },
      { key: "collapse", label: "压缩连续空白为一个空格", kind: "switch", defaultValue: false },
      { key: "keepEmpty", label: "保留空行", kind: "switch", defaultValue: false },
    ], run: (values, context) => result(normalizeLines(input(values, context), {
      trim: boolValue(values, "trim"), collapse: boolValue(values, "collapse"), keepEmpty: boolValue(values, "keepEmpty"),
    }).join("\n")),
  },
  {
    id: "table-columns", name: "表格列提取", category: "text",
    description: "按表头名称或列号提取 CSV、TSV、管道表格列", keywords: ["csv", "column", "表格"],
    fields: [
      inputField("name|age\nAlice|30"),
      { key: "delimiter", label: "输入分隔符", kind: "select", defaultValue: "|", options: DELIMITERS },
      { key: "columns", label: "要提取的列", kind: "text", defaultValue: "name", help: "多个列用逗号分隔；表头模式填列名，否则填从 1 开始的列号" },
      { key: "header", label: "首行是表头", kind: "switch", defaultValue: true },
      { key: "tsv", label: "输出使用制表符", kind: "switch", defaultValue: false },
      { key: "keepEmpty", label: "保留空行", kind: "switch", defaultValue: false },
    ], run: (values, context) => {
      const delimiter = textValue(values, "delimiter");
      const rows = extractTableColumns(input(values, context), {
        delimiter, columns: textValue(values, "columns"), header: boolValue(values, "header"), keepEmpty: boolValue(values, "keepEmpty"),
      });
      return tableOutput(rows, delimiter, boolValue(values, "tsv"));
    },
  },
  {
    id: "table-row-filter", name: "表格行筛选", category: "text",
    description: "按文本或数值条件筛选 CSV、TSV、管道表格行", keywords: ["csv", "row", "筛选"],
    fields: [
      inputField("name|age\nAlice|30\nBob|20"),
      { key: "delimiter", label: "输入分隔符", kind: "select", defaultValue: "|", options: DELIMITERS },
      { key: "column", label: "筛选列", kind: "text", defaultValue: "age", help: "表头模式填列名，否则填从 1 开始的列号" },
      { key: "operator", label: "比较方式", kind: "select", defaultValue: "gte", options: [{ value: "equals", label: "等于" }, { value: "contains", label: "包含" }, { value: "starts-with", label: "前缀" }, { value: "ends-with", label: "后缀" }, { value: "gt", label: "大于" }, { value: "gte", label: "大于等于" }, { value: "lt", label: "小于" }, { value: "lte", label: "小于等于" }] },
      { key: "target", label: "比较值", kind: "text", defaultValue: "25" },
      { key: "header", label: "首行是表头", kind: "switch", defaultValue: true },
      { key: "ignoreCase", label: "文本比较忽略大小写", kind: "switch", defaultValue: false },
      { key: "invert", label: "反向排除匹配行", kind: "switch", defaultValue: false },
      { key: "keepEmpty", label: "保留空行", kind: "switch", defaultValue: false },
    ], run: (values, context) => {
      const delimiter = textValue(values, "delimiter");
      const rows = filterTableRows(input(values, context), {
        delimiter, column: textValue(values, "column"), operator: textValue(values, "operator"), target: textValue(values, "target"),
        header: boolValue(values, "header"), ignoreCase: boolValue(values, "ignoreCase"),
        invert: boolValue(values, "invert"), keepEmpty: boolValue(values, "keepEmpty"),
      });
      return tableOutput(rows, delimiter);
    },
  },
];
