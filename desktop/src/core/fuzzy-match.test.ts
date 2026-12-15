import { expect, test } from "nsh/test";
import { isFuzzyMatch } from "./fuzzy-match";

test("允许一次编辑和相邻字母换位", () => {
  expect(isFuzzyMatch("jsn", "json")).toBe(true);
  expect(isFuzzyMatch("jso", "json")).toBe(true);
  expect(isFuzzyMatch("jsno", "json")).toBe(true);
  expect(isFuzzyMatch("bas64", "base64")).toBe(true);
});

test("允许最多跳过两个字符的有序子序列", () => {
  expect(isFuzzyMatch("wbt", "wbtj")).toBe(true);
  expect(isFuzzyMatch("wtj", "wbtj")).toBe(true);
});

test("拒绝过短、过长、中文和超过限制的差异", () => {
  expect(isFuzzyMatch("wb", "wbtj")).toBe(false);
  expect(isFuzzyMatch("文本", "文本统计")).toBe(false);
  expect(isFuzzyMatch("j", "json")).toBe(false);
  expect(isFuzzyMatch("jxxxxn", "json")).toBe(false);
  expect(isFuzzyMatch("abcd", "ab")).toBe(false);
});
