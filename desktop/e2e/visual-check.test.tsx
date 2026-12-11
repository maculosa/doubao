import { open, test } from "nsh/test";

/** 真实平台视觉巡测：nsh test e2e/visual-check.test.tsx --target macos。 */
test("截取首页和工具工作区", async () => {
  const app = await open("../App.tsx", { width: 1280, height: 820 });
  await app.screenshot(".visual/home.png");
  await app.press("role:button[文本统计] >> nth=0");
  await app.waitFor("结果");
  await app.press("role:button[运行]");
  await app.waitFor("UTF-8 字节数");
  await app.screenshot(".visual/tool-light.png");
  await app.setColorScheme("dark");
  await app.screenshot(".visual/tool-dark.png");
});
