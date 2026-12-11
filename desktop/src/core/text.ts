import {
  addDecimal,
  compareDecimal,
  divideDecimal,
  formatDecimal,
  parseDecimal,
} from "./decimal";

/** 对应 Python str.splitlines：末尾单个换行不会多产生一个空行。 */
export function splitLines(text: string): string[] {
  if (text === "") return [];
  const lines = text.split(/\r\n|\r|\n/);
  if (lines.at(-1) === "" && /(?:\r\n|\r|\n)$/u.test(text)) lines.pop();
  return lines;
}

/** Python casefold 的桌面近似：覆盖常见 Unicode 大小写折叠。 */
export function foldCase(value: string): string {
  return value.toLocaleLowerCase();
}

/** 统计字符时按 Unicode 码点计数，与 Python len(str) 保持一致。 */
export function codePointLength(value: string): number {
  return Array.from(value).length;
}

/** 计算原文本统计工具的五项指标。 */
export function textStats(text: string): Record<string, number> {
  return {
    lines: text ? splitLines(text).length : 0,
    words: text.split(/\s+/).filter(Boolean).length,
    characters: codePointLength(text),
    nonWhitespace: Array.from(text).filter((char) => !/\s/u.test(char)).length,
    utf8Bytes: new TextEncoder().encode(text).byteLength,
  };
}

/** 按原工具规则提取连续字母、数字或汉字片段。 */
export function wordFrequency(text: string, keepCase: boolean, minLength: number): Array<[string, number]> {
  const tokens = text.match(/[^\W_]+/gu) ?? [];
  const counts = new Map<string, number>();
  for (const raw of tokens) {
    const token = keepCase ? raw : raw.toLocaleLowerCase();
    if (codePointLength(token) < minLength) continue;
    counts.set(token, (counts.get(token) ?? 0) + 1);
  }
  return [...counts.entries()].sort(([wordA, countA], [wordB, countB]) =>
    countB - countA || wordA.localeCompare(wordB),
  );
}

/** 执行大小写转换；mode 与原 CLI 子命令一致。 */
export function changeCase(text: string, mode: string): string {
  if (mode === "upper") return text.toLocaleUpperCase();
  if (mode === "lower") return text.toLocaleLowerCase();
  if (mode === "capitalize") {
    return text.toLocaleLowerCase().replace(/^\p{L}/u, (char) => char.toLocaleUpperCase());
  }
  if (mode === "swap") {
    return Array.from(text, (char) =>
      char === char.toLocaleUpperCase() ? char.toLocaleLowerCase() : char.toLocaleUpperCase(),
    ).join("");
  }
  return text.toLocaleLowerCase().replace(/(^|[^\p{L}\p{N}])(\p{L})/gu, (_match, prefix, char) =>
    `${prefix}${char.toLocaleUpperCase()}`,
  );
}

/** 按字面量替换；max=0 表示全部，替换文本中的 $ 不具有特殊含义。 */
export function replaceLiteral(text: string, find: string, replacement: string, ignoreCase: boolean, max: number): string {
  if (!find) throw new Error("请填写要查找的内容");
  if (max < 0) throw new Error("最大替换次数不能小于 0；0 表示替换全部");
  const escaped = find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(escaped, ignoreCase ? "giu" : "gu");
  let output = "";
  let lastIndex = 0;
  let replacements = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    output += text.slice(lastIndex, start);
    output += max === 0 || replacements < max ? replacement : match[0];
    if (max === 0 || replacements < max) replacements += 1;
    lastIndex = start + match[0].length;
  }
  return output + text.slice(lastIndex);
}

/** 行去重，保留首次出现的行。 */
export function dedupeLines(text: string, options: { trim: boolean; ignoreCase: boolean; keepEmpty: boolean }): string[] {
  const seen = new Set<string>();
  const output: string[] = [];
  for (const raw of splitLines(text)) {
    const line = options.trim ? raw.trim() : raw;
    if (!line && !options.keepEmpty) continue;
    const key = options.ignoreCase ? foldCase(line) : line;
    if (seen.has(key)) continue;
    seen.add(key);
    output.push(line);
  }
  return output;
}

/** 行排序；数字行排在非数字行之前，比较使用精确十进制。 */
export function sortLines(text: string, options: {
  reverse: boolean;
  ignoreCase: boolean;
  numeric: boolean;
  unique: boolean;
  trim: boolean;
  keepEmpty: boolean;
}): string[] {
  let lines = splitLines(text);
  if (!options.keepEmpty) lines = lines.filter((line) => line.trim());

  if (options.unique) {
    const seen = new Set<string>();
    lines = lines.filter((line) => {
      const value = options.trim ? line.trim() : line;
      const key = options.ignoreCase ? foldCase(value) : value;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  const parsed = new Map<string, ReturnType<typeof parseDecimal> | null>();
  const compareValue = (line: string) => {
    const value = options.trim ? line.trim() : line;
    const compare = options.ignoreCase ? foldCase(value) : value;
    if (!options.numeric) return { group: 0, number: null, compare };
    if (!parsed.has(line)) {
      try {
        parsed.set(line, parseDecimal(value));
      } catch {
        parsed.set(line, null);
      }
    }
    return { group: parsed.get(line) ? 0 : 1, number: parsed.get(line) ?? null, compare };
  };

  return lines.sort((left, right) => {
    const a = compareValue(left);
    const b = compareValue(right);
    let order = a.group - b.group;
    if (order === 0 && a.number && b.number) order = compareDecimal(a.number, b.number);
    if (order === 0) order = a.compare < b.compare ? -1 : a.compare > b.compare ? 1 : 0;
    return options.reverse ? -order : order;
  });
}

/** 过滤行；startsWith 与 endsWith 同时存在时优先前缀，与原 CLI 一致。 */
export function filterLines(text: string, options: {
  find: string;
  ignoreCase: boolean;
  trim: boolean;
  invert: boolean;
  keepEmpty: boolean;
  match: "contains" | "starts-with" | "ends-with";
}): string[] {
  if (!options.find) throw new Error("请填写要匹配的内容");
  const normalize = (value: string) => {
    const trimmed = options.trim ? value.trim() : value;
    return options.ignoreCase ? foldCase(trimmed) : trimmed;
  };
  const needle = normalize(options.find);
  return splitLines(text).filter((raw) => {
    const line = options.trim ? raw.trim() : raw;
    if (!line && !options.keepEmpty) return false;
    const target = normalize(line);
    let matched = target.includes(needle);
    if (options.match === "starts-with") matched = target.startsWith(needle);
    if (options.match === "ends-with") matched = target.endsWith(needle);
    return options.invert ? !matched : matched;
  });
}

/** 规范化每行空白；连续空白包含换行以外的普通空白字符。 */
export function normalizeLines(text: string, options: { trim: boolean; collapse: boolean; keepEmpty: boolean }): string[] {
  const output: string[] = [];
  for (const raw of splitLines(text)) {
    let line = raw;
    if (options.trim) line = line.trim();
    if (options.collapse) line = line.replace(/\s+/gu, " ");
    if (!line && !options.keepEmpty) continue;
    output.push(line);
  }
  return output;
}

/** 为文本行添加右对齐编号。 */
export function numberLines(text: string, start: number, width: number, skipEmpty: boolean): string[] {
  if (start < 1) throw new Error("起始编号必须大于或等于 1");
  if (width < 0) throw new Error("编号列宽度不能小于 0");
  let lines = splitLines(text);
  if (skipEmpty) lines = lines.filter((line) => line.trim());
  if (!lines.length) return [];
  const actualWidth = Math.max(1, width || String(start + lines.length - 1).length);
  return lines.map((line, index) => `${String(start + index).padStart(actualWidth, " ")}  ${line}`);
}

/** 按空格优先换行；超长单词按字符拆开。 */
export function wrapText(text: string, width: number, indent: string, keepEmpty: boolean): string[] {
  if (width < 1) throw new Error("行宽必须大于 0");
  if (codePointLength(indent) >= width) throw new Error("缩进长度不能达到或超过行宽");
  const output: string[] = [];

  for (const sourceLine of splitLines(text)) {
    if (!sourceLine.trim()) {
      if (keepEmpty) output.push("");
      continue;
    }
    let current = "";
    for (const word of sourceLine.split(/\s+/u).filter(Boolean)) {
      const candidate = current ? `${current} ${word}` : word;
      if (codePointLength(indent + candidate) <= width) {
        current = candidate;
        continue;
      }
      if (current) output.push(indent + current);
      if (codePointLength(indent + word) <= width) {
        current = word;
        continue;
      }
      const limit = Math.max(1, width - codePointLength(indent));
      const chars = Array.from(word);
      for (let index = 0; index < chars.length; index += limit) {
        const chunk = chars.slice(index, index + limit).join("");
        if (index + limit >= chars.length) current = chunk;
        else output.push(indent + chunk);
      }
    }
    if (current) output.push(indent + current);
  }
  return output;
}

/** 解析 CSV/TSV/管道表格，支持引号、转义引号和字段内换行。 */
export function parseTable(text: string, delimiter: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (char === '"') quoted = false;
      else field += char;
      continue;
    }
    if (char === '"' && field === "") quoted = true;
    else if (char === delimiter) {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += char;
  }
  if (field || row.length || text.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

/** 按 Python csv.writer 的最小引用规则序列化表格。 */
export function serializeTable(rows: string[][], delimiter: string): string {
  const quote = (value: string) => {
    if (!value.includes(delimiter) && !/["\r\n]/.test(value)) return value;
    return `"${value.replace(/"/g, '""')}"`;
  };
  return rows.map((row) => row.map(quote).join(delimiter)).join("\n");
}

/** 从表头或 1 开始的列号解析列索引。 */
export function resolveColumn(raw: string, header: string[] | null): number {
  const value = raw.trim();
  if (header) {
    const index = header.map((name) => name.trim()).indexOf(value);
    if (index < 0) throw new Error(`表头中不存在列：${value}`);
    return index;
  }
  if (!/^\d+$/.test(value) || Number(value) < 1) throw new Error("非表头模式下列号必须从 1 开始");
  return Number(value) - 1;
}

/** 表格列提取。 */
export function extractTableColumns(text: string, options: {
  delimiter: string;
  columns: string;
  header: boolean;
  keepEmpty: boolean;
}): string[][] {
  let rows = parseTable(text, options.delimiter);
  if (!options.keepEmpty) rows = rows.filter((row) => row.some((cell) => cell !== ""));
  if (!rows.length) throw new Error("输入表格为空");
  const header = options.header ? rows[0] : null;
  const names = options.columns.split(",").map((name) => name.trim()).filter(Boolean);
  if (!names.length) throw new Error("至少提供一个列名或列号");
  const indices = names.map((name) => resolveColumn(name, header));
  const source = header ? rows.slice(1) : rows;
  const output = indices.map((index) => (header ? header[index] : ""));
  const result = header ? [output] : [];
  for (const row of source) {
    result.push(indices.map((index) => (index < row.length ? row[index].trim() : "")));
  }
  return result;
}

/** 表格行筛选，保留表头（若启用）。 */
export function filterTableRows(text: string, options: {
  delimiter: string;
  column: string;
  operator: string;
  target: string;
  header: boolean;
  ignoreCase: boolean;
  invert: boolean;
  keepEmpty: boolean;
}): string[][] {
  let rows = parseTable(text, options.delimiter);
  if (!options.keepEmpty) rows = rows.filter((row) => row.some((cell) => cell !== ""));
  if (!rows.length) throw new Error("输入表格为空");
  const header = options.header ? rows[0] : null;
  const column = resolveColumn(options.column, header);
  const wantedNumber = ["gt", "gte", "lt", "lte"].includes(options.operator)
    ? parseDecimal(options.target)
    : null;

  const matches = (raw: string) => {
    const value = raw.trim();
    if (wantedNumber) {
      const current = parseDecimal(value);
      const order = compareDecimal(current, wantedNumber);
      if (options.operator === "gt") return order > 0;
      if (options.operator === "gte") return order >= 0;
      if (options.operator === "lt") return order < 0;
      return order <= 0;
    }
    const left = options.ignoreCase ? foldCase(value) : value;
    const right = options.ignoreCase ? foldCase(options.target) : options.target;
    if (options.operator === "equals") return left === right;
    if (options.operator === "starts-with") return left.startsWith(right);
    if (options.operator === "ends-with") return left.endsWith(right);
    return left.includes(right);
  };

  const result = header ? [header] : [];
  for (const row of header ? rows.slice(1) : rows) {
    const value = column < row.length ? row[column] : "";
    let matched = matches(value);
    if (options.invert) matched = !matched;
    if (matched) result.push(row);
  }
  return result;
}

/** 数值汇总；输出与 Python normalize 一样去掉多余尾零。 */
export function summarizeNumbers(values: string[], delimiter: string, skipInvalid: boolean): string {
  const delimiters: Record<string, string> = {
    comma: ",", semicolon: ";", tab: "\t", newline: "\n", space: "space",
  };
  delimiter = delimiters[delimiter] ?? delimiter;
  const text = values.join("\n");
  const parts = delimiter === "space"
    ? text.split(/\s+/u)
    : delimiter === "newline"
      ? splitLines(text)
      : splitLines(text).flatMap((line) => line.split(delimiter));
  const numbers = [];
  const invalid: string[] = [];
  for (const raw of parts) {
    const token = raw.trim();
    if (!token) continue;
    try {
      numbers.push(parseDecimal(token.replace(/%$/u, "")));
    } catch {
      invalid.push(raw.trim());
    }
  }
  if (invalid.length && !skipInvalid) throw new Error(`无法解析数值：${invalid.slice(0, 5).join(", ")}`);
  if (!numbers.length) throw new Error("未找到可统计的数值");
  numbers.sort(compareDecimal);
  const count = numbers.length;
  const total = numbers.reduce(addDecimal, { units: 0n, scale: 0 });
  const average = divideDecimal(total, { units: BigInt(count), scale: 0 });
  const middle = Math.floor(count / 2);
  const median = count % 2
    ? numbers[middle]
    : divideDecimal(addDecimal(numbers[middle - 1], numbers[middle]), { units: 2n, scale: 0 });
  const rows: Array<[string, string]> = [
    ["count", String(count)],
    ["sum", formatDecimal(total)],
    ["average", formatDecimal(average)],
    ["median", formatDecimal(median)],
    ["minimum", formatDecimal(numbers[0])],
    ["maximum", formatDecimal(numbers[count - 1])],
  ];
  return rows.map(([key, value]) => `${key}: ${value}`).join("\n");
}
