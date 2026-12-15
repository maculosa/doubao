import { open, test } from "nsh/test";

/** 真实平台视觉巡测：nsh test e2e/visual-check.test.tsx --target macos。 */
test("截取首页和工具工作区", async () => {
  const app = await open("../App.tsx", { width: 1280, height: 820 });
  await app.screenshot(".visual/home.png");
  await app.hover("role:button[收起侧边栏]");
  await app.waitFor("text:收起侧边栏");
  await app.screenshot(".visual/home-sidebar-tooltip.png");
  await app.press("role:button[收起侧边栏]");
  await app.waitFor("role:button[展开侧边栏]");
  await app.screenshot(".visual/home-sidebar-collapsed.png");
  await app.setColorScheme("light");
  await app.screenshot(".visual/home-sidebar-collapsed-light.png");
  await app.press("role:button[展开侧边栏]");
  await app.waitFor("role:button[收起侧边栏]");
  await app.screenshot(".visual/home-light.png");
  await app.setViewport(640, 420);
  await app.screenshot(".visual/home-minimum-light.png");
  await app.setViewport(1280, 820);
  await app.press("role:button[文本统计] >> nth=0");
  await app.waitFor("结果");
  await app.press("role:button[运行]");
  await app.waitFor("UTF-8 字节数");
  await app.screenshot(".visual/tool-light.png");
  await app.setColorScheme("dark");
  await app.screenshot(".visual/tool-dark.png");

  await app.keyboard.press("mod+k");
  await app.waitFor("text:页面与操作");
  await app.screenshot(".visual/command-dark.png");
  await app.setColorScheme("light");
  await app.screenshot(".visual/command-light.png");
  await app.type("text:搜索工具或命令…", "时间");
  await app.waitFor("text:时间戳转换");
  await app.screenshot(".visual/command-results-light.png");
  await app.keyboard.press("down");
  await app.screenshot(".visual/command-highlight-light.png");
  await app.setViewport(640, 420);
  await app.screenshot(".visual/command-minimum-light.png");
  await app.setViewport(1280, 820);
  await app.clear("text:搜索工具或命令…");
  await app.type("text:搜索工具或命令…", "不存在的工具 xyz");
  await app.waitFor("id:command-empty");
  await app.screenshot(".visual/command-empty-light.png");
});
