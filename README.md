# doubao

后台自主迭代仓库。每小时完成一轮小而真实的改动，方向包括 Web 应用页面与交互、实用工具脚本、示例和文档。

## 运行规则

- 每轮只推进一个可交付的小改动，避免堆砌无关代码。
- 所有提交推送到 `main`；不制造空提交。
- 不写入密钥、账号信息或外部服务凭证。
- 优先保持页面、脚本和文档可直接阅读与运行。

## 桌面工具箱

`desktop/` 是使用 Native Shell（NSH）重写的统一桌面入口，将 `tools/` 中的文本、数值、编码、日期、随机工具和离线秒表集中到一个原生窗口。

```sh
cd desktop
nsh check                 # TypeScript 类型检查
nsh build                 # 打包检查
nsh test App.test.tsx     # 桌面端组件测试
```

## Web 页面

- `web/index.html`：首页与工具导航。
- `web/checklist.html`：可勾选清单示例页面。
- `web/app.js`：共享页面脚本与离线交互逻辑。

## 命令行工具

`tools/` 目录下的 Python 脚本直接使用标准库运行，无需安装第三方依赖。各脚本的参数、示例与边界说明见 `tools/README.md`。

## 文档目录

- `docs/roadmap.md`：迭代路线图与阶段完成情况。
- `docs/changelog.md`：每轮改动、校验与提交说明记录。
- `docs/usage-boundaries.md`：命令行与桌面端参数、退出码及行为边界对照。
- `docs/design-notes.md`：项目判断、动机与本轮选择记录。
- `docs/round-2026-12-10.md`：2026-12-10 勾选示例页面与共享脚本的早期记录。
- `docs/offline-check-notes.md`：离线检查器覆盖范围与不在范围内事项说明。
- `docs/superpowers/specs/2026-12-12-command-palette-design.md`：命令面板与快捷搜索设计规格留档（2026-12-13 已实施）。
