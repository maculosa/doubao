import { expect, open, test } from "nsh/test";

test("从首页进入文本统计并得到结果", async () => {
  const app = await open("./App.tsx", { width: 1280, height: 820 });
  await app.waitFor("日常工具，在一个本地窗口里完成");
  await app.press("role:button[文本统计] >> nth=0");
  await app.waitFor("填入示例");
  await app.clear("id:field-input");
  await app.type("id:field-input", "Hello doubao");
  await app.press("role:button[运行]");
  await app.waitFor("UTF-8 字节数");
  expect(app.texts()).toContain("12");
  expect(app.texts()).toContain("11");
  expect(app.texts().some((text) => text.includes("行数: 1"))).toBe(true);
});

test("搜索工具并完成百分比计算", async () => {
  const app = await open("./App.tsx", { width: 1280, height: 820 });
  await app.type("text:搜索工具", "百分比");
  await app.press("role:button[百分比计算] >> nth=0");
  await app.clear("id:field-number");
  await app.type("id:field-number", "240");
  await app.clear("id:field-percent");
  await app.type("id:field-percent", "15");
  await app.press("role:button[运行]");
  await app.waitFor("15.00% of 240.00 = 36.00");
});

test("切换工具后表单与结果不串用，动态模式可直接运行", async () => {
  const app = await open("./App.tsx", { width: 1280, height: 820 });
  await app.press("role:button[文本统计] >> nth=0");
  await app.clear("id:field-input");
  await app.type("id:field-input", "abc");
  await app.press("role:button[运行]");
  await app.waitFor("UTF-8 字节数");
  await app.press("role:button[百分比计算] >> nth=0");
  await app.waitFor("id:field-number");
  expect(app.count("id:field-input")).toBe(0);
  await app.press("role:button[运行]");
  await app.waitFor("15.00% of 240.00 = 36.00");
  await app.press("id:select-mode");
  await app.press("新旧值变化率");
  await app.waitFor("id:field-old");
  await app.press("role:button[运行]");
  await app.waitFor("从 80.00 到 100.00：增长 25.00%");
});

test("选择 UTF-8 文件后可直接统计", async () => {
  const app = await open("./App.tsx", { width: 1280, height: 820 });
  app.onPick(() => [{ name: "sample.txt", data: new TextEncoder().encode("file text") }]);
  await app.press("role:button[文本统计] >> nth=0");
  await app.clear("id:field-input");
  await app.press("role:button[选择输入文本文件]");
  await app.waitFor("sample.txt");
  await app.press("role:button[运行]");
  await app.waitUntil(() => app.texts().some((text) => text.includes("行数: 1") && text.includes("字符数: 9")));
});

test("矮窗口长表单仍可直接运行", async () => {
  const app = await open("./App.tsx", { width: 1100, height: 600 });
  await app.type("text:搜索工具", "表格行筛选");
  await app.press("role:button[表格行筛选] >> nth=0");
  await app.waitFor("id:field-target");

  await app.press("id:run-tool");
  await app.waitFor("复制");
  expect(app.texts().some((text) => text.includes("Alice|30"))).toBe(true);
});

test("侧栏收起后可恢复，当前工具保持打开", async () => {
  const app = await open("./App.tsx", { width: 1280, height: 820, reducedMotion: true });
  await app.press("role:button[文本统计] >> nth=0");
  await app.waitFor("填入示例");

  await app.press("role:button[收起侧边栏]");
  await app.waitFor("role:button[展开侧边栏]");
  await app.waitUntil(() => app.count("role:button[工具总览]") === 0);
  expect(app.texts()).toContain("文本统计");
  expect(app.texts()).toContain("填入示例");

  await app.press("role:button[展开侧边栏]");
  await app.waitFor("role:button[收起侧边栏]");
  await app.waitFor("text:搜索工具");
  expect(app.texts()).toContain("填入示例");
});

test("秒表开始、暂停和重置", async () => {
  const app = await open("./App.tsx", { width: 1280, height: 820 });
  await app.press("role:button[离线秒表]");
  await app.press("role:button[开始]");
  await app.waitUntil(() => app.texts().some((text) => text.startsWith("00:0")), { timeout: 1500 });
  await app.press("role:button[暂停]");
  await app.press("role:button[重置秒表]");
  await app.waitFor("00:00.00");
});
