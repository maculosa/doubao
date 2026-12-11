import { resolve } from "path";
import { open, test } from "nsh/test";

/** 真实 macOS 宿主验证 python3 只读检查；headless 不支持子进程。 */
test("桌面端调用原检查器", async () => {
  const app = await open("../App.tsx", { width: 1280, height: 820 });
  await app.type("text:搜索工具", "一致性");
  await app.press("role:button[工具一致性检查] >> nth=0");
  await app.clear("id:field-root");
  await app.type("id:field-root", resolve(".."));
  await app.press("role:button[运行]");
  await app.waitFor("校验通过：31 个工具引用均可解析，Python 脚本语法检查通过。");
});
