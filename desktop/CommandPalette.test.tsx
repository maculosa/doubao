import { expect, open, test } from "nsh/test";

/** 打开统一测试应用并等待首页可操作。 */
async function launch() {
  const app = await open("./App.tsx", { width: 1280, height: 820, reducedMotion: true });
  await app.waitFor("日常工具，在一个本地窗口里完成");
  return app;
}

/** 从顶栏打开面板并等待搜索框获得内容入口。 */
async function openByButton(app: Awaited<ReturnType<typeof launch>>) {
  await app.press("id:open-command-palette");
  await app.waitFor("id:command-palette");
  await app.waitFor("text:页面与操作");
}

test("顶栏按钮和 mod+k 均可打开，再次按下快捷键关闭", async () => {
  const app = await launch();
  await openByButton(app);
  expect(app.shows("id:command-dialog")).toBe(true);
  await app.keyboard.press("escape");
  await app.waitUntil(() => !app.shows("id:command-dialog"));

  await app.keyboard.press("mod+k");
  await app.waitFor("id:command-dialog");
  await app.keyboard.press("mod+k");
  await app.waitUntil(() => !app.shows("id:command-dialog"));
});

test("搜索后用方向键移动高亮并回车打开工具", async () => {
  const app = await launch();
  await app.keyboard.press("mod+k");
  await app.waitFor("text:页面与操作");
  await app.type("text:搜索工具或命令…", "日期");
  await app.waitFor("text:时间戳转换");
  await app.keyboard.press("down");
  await app.keyboard.press("enter");
  await app.waitFor("填入示例");
  expect(app.texts()).toContain("时间戳转换");
  expect(app.shows("id:command-dialog")).toBe(false);
});

test("面板支持首字母和轻量容错搜索", async () => {
  const app = await launch();
  await app.keyboard.press("mod+k");
  await app.waitFor("id:command-dialog");
  await app.type("text:搜索工具或命令…", "wbtj");
  await app.keyboard.press("enter");
  await app.waitFor("填入示例");
  expect(app.texts()).toContain("文本统计");

  await app.keyboard.press("mod+k");
  await app.waitFor("id:command-dialog");
  await app.type("text:搜索工具或命令…", "jsno");
  await app.keyboard.press("enter");
  await app.waitFor("填入示例");
  expect(app.texts()).toContain("JSON 格式化");
});

test("点击搜索结果可直接打开工具", async () => {
  const app = await launch();
  await openByButton(app);
  await app.type("text:搜索工具或命令…", "base64");
  await app.waitFor("text:Base64 编解码");
  await app.press("id:command-palette >> text:Base64 编解码");
  await app.waitFor("填入示例");
  expect(app.texts()).toContain("Base64 编解码");
  expect(app.shows("id:command-dialog")).toBe(false);
});

test("无结果显示说明，Escape 先清空查询再关闭", async () => {
  const app = await launch();
  await openByButton(app);
  await app.type("text:搜索工具或命令…", "不存在的工具 xyz");
  await app.waitFor("id:command-empty");

  await app.keyboard.press("escape");
  await app.waitFor("text:全部工具");
  expect(app.shows("id:command-empty")).toBe(false);
  expect(app.shows("id:command-dialog")).toBe(true);
  await app.keyboard.press("escape");
  await app.waitUntil(() => !app.shows("id:command-dialog"));
});

test("面板可切换侧栏和深浅色", async () => {
  const app = await launch();
  await openByButton(app);
  await app.type("text:搜索工具或命令…", "收起侧边栏");
  await app.keyboard.press("enter");
  await app.waitFor("role:button[展开侧边栏]");
  expect(app.shows("id:command-dialog")).toBe(false);

  await app.keyboard.press("mod+k");
  await app.waitFor("id:command-dialog");
  await app.type("text:搜索工具或命令…", "深色模式");
  await app.keyboard.press("enter");
  await app.waitFor("role:button[切换到浅色外观]");
});

test("面板收藏当前工具后可取消，并保留页面", async () => {
  const app = await launch();
  await app.press("role:button[文本统计] >> nth=0");
  await app.waitFor("填入示例");
  await openByButton(app);
  await app.type("text:搜索工具或命令…", "收藏当前工具");
  await app.keyboard.press("enter");
  await app.waitFor("role:button[取消收藏当前工具]");
  expect(app.texts()).toContain("文本统计");

  await openByButton(app);
  await app.type("text:搜索工具或命令…", "取消收藏当前工具");
  await app.keyboard.press("enter");
  await app.waitFor("role:button[收藏当前工具]");
});

test("通过面板离开再返回，表单草稿仍保留", async () => {
  const app = await launch();
  await app.press("role:button[文本统计] >> nth=0");
  await app.clear("id:field-input");
  await app.type("id:field-input", "draft keeps me");

  await app.keyboard.press("mod+k");
  await app.waitFor("id:command-dialog");
  await app.type("text:搜索工具或命令…", "百分比计算");
  await app.keyboard.press("enter");
  await app.waitFor("id:field-number");

  await app.keyboard.press("mod+k");
  await app.waitFor("id:command-dialog");
  await app.type("text:搜索工具或命令…", "文本统计");
  await app.keyboard.press("enter");
  await app.waitFor("id:field-input");
  expect(app.value("id:field-input")).toBe("draft keeps me");
});

test("面板可返回工具总览和打开离线秒表", async () => {
  const app = await launch();
  await app.press("role:button[文本统计] >> nth=0");
  await app.keyboard.press("mod+k");
  await app.waitFor("id:command-dialog");
  await app.type("text:搜索工具或命令…", "工具总览");
  await app.keyboard.press("enter");
  await app.waitFor("日常工具，在一个本地窗口里完成");

  await openByButton(app);
  await app.type("text:搜索工具或命令…", "离线秒表");
  await app.keyboard.press("enter");
  await app.waitFor("role:button[开始]");
  expect(app.texts()).toContain("00:00.00");
});
