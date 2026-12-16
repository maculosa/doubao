import {
  addDecimal,
  compareDecimal,
  divideDecimal,
  fixed2,
  multiplyDecimal,
  parseDecimal,
  roundDecimal,
  subtractDecimal,
} from "../core/decimal";
import { integerField } from "../core/inputs";
import { summarizeNumbers } from "../core/text";
import { boolValue, result, textValue, type ToolDefinition, type ToolValues } from "../core/types";

/** 解析一个必填十进制字段。 */
function numberField(values: ToolValues, key: string, label: string) {
  try {
    return parseDecimal(textValue(values, key));
  } catch {
    throw new Error(`请输入有效的${label}`);
  }
}

/** 账单分摊：总额加小费后取整到分，尾差归最后一人。 */
function splitBill(values: ToolValues) {
  const total = numberField(values, "total", "账单总额");
  const tip = numberField(values, "tip", "小费");
  const people = integerField(values, "people", "人数", 1, 1000);
  if (compareDecimal(total, { units: 0n, scale: 0 }) < 0) throw new Error("账单总额不能为负数");
  if (compareDecimal(tip, { units: 0n, scale: 0 }) < 0) throw new Error("小费或服务费不能为负数");

  const grand = roundDecimal(addDecimal(total, tip), 2);
  const share = roundDecimal(divideDecimal(grand, { units: BigInt(people), scale: 0 }), 2);
  const residual = roundDecimal(subtractDecimal(grand, multiplyDecimal(share, { units: BigInt(people), scale: 0 })), 2);
  const rawNames = textValue(values, "names").split(/[,，]/u).map((name) => name.trim()).filter(Boolean);
  if (rawNames.length && rawNames.length !== people) throw new Error(`姓名数量必须与人数一致（${people} 人）`);
  const names = rawNames.length ? rawNames : Array.from({ length: people }, (_, index) => `成员 ${index + 1}`);
  const lines = [`账单总额: ${fixed2(grand)}`, `基础每人份额: ${fixed2(share)}`];
  if (tip.units > 0n) lines.splice(1, 0, `小费/服务费: ${fixed2(tip)}`);
  names.forEach((name, index) => {
    const amount = index === names.length - 1 ? addDecimal(share, residual) : share;
    const note = index === names.length - 1 && residual.units !== 0n ? `（承担尾差 ${fixed2(residual)}）` : "";
    lines.push(`- ${name}: ${fixed2(amount)}${note}`);
  });
  return result(lines.join("\n"));
}

/** 三种百分比计算共用一个模式字段。 */
function percentage(values: ToolValues) {
  const mode = textValue(values, "mode");
  if (mode === "change") {
    const oldValue = numberField(values, "old", "旧值");
    const next = numberField(values, "new", "新值");
    if (oldValue.units === 0n) throw new Error("计算变化率时，旧值不能为 0");
    const change = multiplyDecimal(divideDecimal(subtractDecimal(next, oldValue), oldValue), { units: 100n, scale: 0 });
    const order = compareDecimal(change, { units: 0n, scale: 0 });
    const direction = order >= 0 ? "增长" : "下降";
    return result(`从 ${fixed2(oldValue)} 到 ${fixed2(next)}：${direction} ${fixed2({ units: change.units < 0n ? -change.units : change.units, scale: change.scale })}%`);
  }
  if (mode === "ratio") {
    const part = numberField(values, "part", "部分数值");
    const whole = numberField(values, "whole", "整体数值");
    if (whole.units === 0n) throw new Error("计算占比时，整体数值不能为 0");
    const ratio = multiplyDecimal(divideDecimal(part, whole), { units: 100n, scale: 0 });
    return result(`${fixed2(part)} / ${fixed2(whole)} = ${fixed2(ratio)}%`);
  }
  const number = numberField(values, "number", "原始数值");
  const percent = numberField(values, "percent", "百分比");
  const answer = divideDecimal(multiplyDecimal(number, percent), { units: 100n, scale: 0 });
  return result(`${fixed2(percent)}% of ${fixed2(number)} = ${fixed2(answer)}`);
}

/** 求最大公约数。 */
function gcd(a: bigint, b: bigint): bigint {
  let left = a;
  let right = b;
  while (right !== 0n) [left, right] = [right, left % right];
  return left;
}

/** 整数分析；因数分析限制在 10^12，GCD/LCM 使用安全整数。 */
function inspectInteger(values: ToolValues) {
  const mode = textValue(values, "mode");
  // 因数枚举是 O(sqrt(n))；限制为 10^12，避免桌面主线程长时间无响应。
  const rawA = integerField(values, "a", "整数 A", 1, 1_000_000_000_000);
  const a = BigInt(rawA);
  if (mode === "gcd" || mode === "lcm") {
    const rawB = integerField(values, "b", "整数 B", 1, Number.MAX_SAFE_INTEGER);
    const b = BigInt(rawB);
    if (mode === "gcd") return result(`最大公约数: ${gcd(a, b)}`);
    const common = gcd(a, b);
    return result(`最小公倍数: ${(a / common) * b}`);
  }

  const divisors: bigint[] = [];
  const paired: bigint[] = [];
  for (let divisor = 1n; divisor * divisor <= a; divisor += 1n) {
    if (a % divisor !== 0n) continue;
    divisors.push(divisor);
    const other = a / divisor;
    if (other !== divisor) paired.push(other);
  }
  divisors.push(...paired.reverse());
  const factors: bigint[] = [];
  let remaining = a;
  let candidate = 2n;
  while (candidate * candidate <= remaining) {
    while (remaining % candidate === 0n) {
      factors.push(candidate);
      remaining /= candidate;
    }
    candidate += candidate === 2n ? 1n : 2n;
  }
  if (remaining > 1n) factors.push(remaining);
  const lines = [
    `数字: ${a}`,
    `是否质数: ${divisors.length === 2 ? "是" : "否"}`,
    `因数: ${divisors.join(", ")}`,
    `质因数分解: ${factors.length ? factors.join(" × ") : "1"}`,
  ];
  return result(lines.join("\n"));
}

const BASES = [
  { value: "2", label: "二进制" },
  { value: "8", label: "八进制" },
  { value: "10", label: "十进制" },
  { value: "16", label: "十六进制" },
];

/** 进制转换使用 BigInt，支持超出 Number 安全范围的整数。 */
function convertBase(values: ToolValues) {
  const source = integerField(values, "source", "源进制", 2, 16);
  const target = integerField(values, "target", "目标进制", 2, 16);
  if (![2, 8, 10, 16].includes(source) || ![2, 8, 10, 16].includes(target)) throw new Error("进制仅支持 2、8、10、16");
  const raw = textValue(values, "number").trim();
  if (!raw) throw new Error("请输入待转换的数字");
  const valid = source === 2 ? /^[01]+$/u : source === 8 ? /^[0-7]+$/u : source === 10 ? /^\d+$/u : /^[0-9a-f]+$/iu;
  if (!valid.test(raw.replace(/^[+-]/u, ""))) throw new Error(`输入不是有效的 ${source} 进制整数`);
  const negative = raw.startsWith("-");
  const unsigned = raw.replace(/^[+-]/u, "").toLowerCase();
  const decimal = BigInt(`0${source === 16 ? "x" : source === 8 ? "o" : source === 2 ? "b" : ""}${unsigned}`);
  const digits = decimal.toString(target);
  const output = `${negative ? "-" : ""}${target === 16 ? digits : digits}`;
  const names: Record<number, string> = { 2: "binary", 8: "octal", 10: "decimal", 16: "hexadecimal" };
  return result(`${raw} (${names[source]}) = ${output} (${names[target]})`);
}

/** 数值汇总表单适配。 */
function numberSummary(values: ToolValues) {
  const output = summarizeNumbers(
    [textValue(values, "input")],
    textValue(values, "delimiter"),
    boolValue(values, "skipInvalid"),
  );
  const metrics = output.split("\n").map((line) => {
    const [label, value] = line.split(": ");
    return { label, value };
  });
  return result(output, metrics);
}

/** 根据百分比模式只显示当前计算需要的字段。 */
function percentageFields(values: ToolValues) {
  const mode = textValue(values, "mode");
  if (mode === "change") {
    return [
      { key: "old", label: "旧值", kind: "text" as const, defaultValue: "80" },
      { key: "new", label: "新值", kind: "text" as const, defaultValue: "100" },
    ];
  }
  if (mode === "ratio") {
    return [
      { key: "part", label: "部分数值", kind: "text" as const, defaultValue: "12" },
      { key: "whole", label: "整体数值", kind: "text" as const, defaultValue: "48" },
    ];
  }
  return [
    { key: "number", label: "原始数值", kind: "text" as const, defaultValue: "240" },
    { key: "percent", label: "百分比", kind: "text" as const, defaultValue: "15" },
  ];
}

export const numberTools: ToolDefinition[] = [
  {
    id: "split-bill", name: "账单分摊", category: "number",
    description: "按人数拆分账单、小费和尾差", keywords: ["AA", "分账", "amount"],
    fields: [
      { key: "total", label: "账单总额", kind: "text", defaultValue: "128.60" },
      { key: "tip", label: "小费或服务费", kind: "text", defaultValue: "0" },
      { key: "people", label: "分摊人数", kind: "text", defaultValue: "4" },
      { key: "names", label: "成员姓名", kind: "text", placeholder: "可选，用逗号分隔", help: "填写后数量需与人数一致；尾差由最后一位承担" },
    ],
    example: { total: "128.60", tip: "10", people: "4", names: "小林,阿眠,阿青,周六" },
    run: splitBill,
  },
  {
    id: "percentage", name: "百分比计算", category: "number",
    description: "求百分比、变化率或部分占整体的比例", keywords: ["percent", "变化率", "占比"],
    fields: (values) => [
      { key: "mode", label: "计算方式", kind: "select", defaultValue: "of", options: [{ value: "of", label: "求某数的百分之几" }, { value: "change", label: "新旧值变化率" }, { value: "ratio", label: "部分占整体" }] },
      ...percentageFields(values),
    ],
    example: { mode: "of", number: "240", percent: "15", old: "80", new: "100", part: "12", whole: "48" },
    run: percentage,
  },
  {
    id: "integer-inspector", name: "整数分析", category: "number",
    description: "因数、质数、质因数、最大公约数与最小公倍数", keywords: ["gcd", "lcm", "因数", "质数"],
    fields: [
      { key: "mode", label: "分析方式", kind: "select", defaultValue: "inspect", options: [{ value: "inspect", label: "因数与质因数" }, { value: "gcd", label: "最大公约数" }, { value: "lcm", label: "最小公倍数" }] },
      { key: "a", label: "整数 / A", kind: "text", defaultValue: "24" },
      { key: "b", label: "整数 B", kind: "text", defaultValue: "18", help: "仅最大公约数和最小公倍数使用" },
    ],
    run: inspectInteger,
  },
  {
    id: "number-base", name: "进制转换", category: "number",
    description: "二进制、八进制、十进制与十六进制整数互转", keywords: ["base", "bin", "hex"],
    fields: [
      { key: "number", label: "待转换整数", kind: "text", defaultValue: "255" },
      { key: "source", label: "源进制", kind: "select", defaultValue: "10", options: BASES },
      { key: "target", label: "目标进制", kind: "select", defaultValue: "16", options: BASES },
    ],
    run: convertBase,
  },
  {
    id: "number-stats", name: "数值汇总", category: "number",
    description: "计算数量、总和、平均数、中位数和极值", keywords: ["sum", "mean", "median"],
    fields: [
      { key: "input", label: "数值列表", kind: "textarea", minHeight: "md", defaultValue: "1,2,3,4,5" },
      { key: "delimiter", label: "分隔符", kind: "select", defaultValue: "comma", options: [{ value: "comma", label: "逗号" }, { value: "semicolon", label: "分号" }, { value: "newline", label: "换行" }, { value: "space", label: "任意空白" }, { value: "tab", label: "制表符" }] },
      { key: "skipInvalid", label: "跳过无法解析的内容", kind: "switch", defaultValue: false },
    ],
    example: { input: "10;20;30", delimiter: "semicolon", skipInvalid: false },
    run: numberSummary,
  },
];
