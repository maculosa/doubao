import { expect, test } from "nsh/test";
import { addDecimal, divideDecimal, fixed2, parseDecimal } from "./decimal";
import {
  dedupeLines,
  extractTableColumns,
  filterTableRows,
  replaceLiteral,
  splitLines,
  summarizeNumbers,
  textStats,
  wrapText,
} from "./text";
import { toolById } from "../tools";

/** 直接运行已注册工具，减少 UI 事件对业务断言的干扰。 */
async function run(id: string, values: Record<string, string | boolean>) {
  const tool = toolById(id);
  if (!tool?.run) throw new Error(`未知工具 ${id}`);
  return tool.run(values, { attachments: {} });
}

test("十进制金额保持精确并正确格式化", () => {
  const total = addDecimal(parseDecimal("0.10"), parseDecimal("0.20"));
  expect(fixed2(total)).toBe("0.30");
  const third = divideDecimal(parseDecimal("100"), parseDecimal("3"));
  expect(fixed2(third)).toBe("33.33");
});

test("文本统计兼容空文本、中文和末尾换行", () => {
  expect(textStats("")).toMatchObject({ lines: 0, words: 0, characters: 0, utf8Bytes: 0 });
  expect(textStats("你好 world\n")).toMatchObject({ lines: 1, words: 2, characters: 9, utf8Bytes: 13 });
  expect(splitLines("a\n\nb\n")).toEqual(["a", "", "b"]);
});

test("字面量替换只替换限定次数并保留未命中的原文大小写", () => {
  expect(replaceLiteral("Apple apple APPLE", "apple", "banana", true, 2)).toBe("banana banana APPLE");
  expect(replaceLiteral("a.a", ".", "-", false, 0)).toBe("a-a");
});

test("行去重保留首次出现顺序", () => {
  expect(dedupeLines(" apple\napple\n\nbanana", { trim: true, ignoreCase: true, keepEmpty: false })).toEqual(["apple", "banana"]);
});

test("换行不会让缩进达到或超过行宽", () => {
  expect(() => wrapText("abc", 2, "  ", false)).toThrow("缩进长度");
  expect(wrapText("one two three", 7, "", false)).toEqual(["one two", "three"]);
});

test("表格支持表头列名与数值筛选", () => {
  const csv = "name,age\nAlice,30\nBob,20";
  expect(extractTableColumns(csv, { delimiter: ",", columns: "name", header: true, keepEmpty: false }))
    .toEqual([["name"], ["Alice"], ["Bob"]]);
  const rows = filterTableRows(csv, {
    delimiter: ",", column: "age", operator: "gte", target: "25", header: true,
    ignoreCase: false, invert: false, keepEmpty: false,
  });
  expect(rows).toEqual([["name", "age"], ["Alice", "30"]]);
});

test("数值汇总使用精确十进制并报告非法值", () => {
  expect(summarizeNumbers(["1,2,3,4"], "comma", false)).toContain("median: 2.5");
  expect(summarizeNumbers(["1,2\n3,4"], "comma", false)).toContain("count: 4");
  expect(() => summarizeNumbers(["1,nope"], "comma", false)).toThrow("无法解析数值");
});

test("账单分摊由最后一人承担尾差", async () => {
  const result = await run("split-bill", { total: "128.60", tip: "0", people: "4", names: "" });
  expect(result.text).toContain("成员 4: 32.15");
});

test("百分比变化率拒绝旧值为零", async () => {
  await expect(run("percentage", { mode: "change", old: "0", new: "100" })).rejects.toThrow("旧值不能为 0");
});

test("进制转换支持大整数", async () => {
  const result = await run("number-base", { number: "1010", source: "2", target: "10" });
  expect(result.text).toContain("= 10 (decimal)");
  const big = await run("number-base", { number: "ffffffffffffffff", source: "16", target: "10" });
  expect(big.text).toContain("18446744073709551615");
});

test("日期差与年龄计算和原脚本一致", async () => {
  const diff = await run("date-calculator", { mode: "diff", a: "2026-12-01", b: "2026-12-10" });
  expect(diff.text).toContain("相差天数: 9");
  const age = await run("date-calculator", { mode: "age", birthday: "2024-02-29", today: "2026-12-10" });
  expect(age.text).toContain("2 岁 9 个月 11 天");
});

test("固定种子随机选择可复现 Python 结果", async () => {
  const picked = await run("choice-picker", { mode: "pick", items: "早饭,午饭,晚饭", seed: "42" });
  expect(picked.text).toBe("晚饭");
  const sample = await run("choice-picker", { mode: "sample", items: "一\n二\n三\n四", count: "2", seed: "42" });
  expect(sample.text).toContain("一");
  expect(sample.text).toContain("四");
});

test("无效输入给出可操作错误而不是静默修正", async () => {
  await expect(run("json-formatter", { mode: "validate", input: "{bad", sortKeys: false, indent: "2" })).rejects.toThrow("JSON 解析失败");
  await expect(run("date-calculator", { mode: "diff", a: "2026-02-30", b: "2026-03-01" })).rejects.toThrow("不是真实存在");
  await expect(run("base64", { mode: "decode", input: "%%%" })).rejects.toThrow("Base64 格式不正确");
  await expect(run("table-row-filter", {
    input: "age\nabc", delimiter: ",", column: "age", operator: "gt", target: "1",
    header: true, ignoreCase: false, invert: false, keepEmpty: false,
  })).rejects.toThrow("不是有效数字");
});

test("Base64 与 URL 编码保留中文和特殊字符", async () => {
  const encoded = await run("base64", { mode: "encode", input: "Hello doubao" });
  expect(encoded.text).toBe("SGVsbG8gZG91YmFv");
  const decoded = await run("base64", { mode: "decode", input: "SGVsbG8gZG91YmFv" });
  expect(decoded.text).toBe("Hello doubao");
  const url = await run("url-codec", { mode: "encode", input: "中文 空格", safe: "" });
  expect(url.text).toBe("%E4%B8%AD%E6%96%87%20%E7%A9%BA%E6%A0%BC");
});
