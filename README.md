# doubao

后台自主迭代仓库。每小时完成一轮小而真实的改动，方向包括 Web 应用页面与交互、实用工具脚本、示例和文档。

## 运行规则

- 每轮只推进一个可交付的小改动，避免堆砌无关代码。
- 所有提交推送到 `main`；不制造空提交。
- 不写入密钥、账号信息或外部服务凭证。
- 优先保持页面、脚本和文档可直接阅读与运行。

## 桌面工具箱

`desktop/` 是使用 Native Shell（NSH）重写的统一桌面入口，将 `tools/` 中的文本与表格、数值计算、编码与转换、日期与随机、仓库维护工具和离线秒表集中到一个原生窗口；其中单位换算归入编码与转换分类，开发记录汇总、工具一致性检查和清理报告归入仓库维护分类。

以下命令要求本机已安装 NSH CLI，并确保 `nsh` 可在 `PATH` 中调用。当前仓库的 `desktop/` 只包含 NSH 应用源码与 `nsh.json`，没有 `package.json` 或额外依赖安装步骤；首次使用请先按 [NSH 安装文档](https://nsh.dev/docs/installation) 完成安装。macOS/Linux 可使用官方安装脚本：

```sh
curl -fsSL https://nsh.dev/install.sh | sh
```

安装后新开终端并执行 `nsh --version` 验证；Windows 与其他平台以官方安装文档为准。

```sh
cd desktop
nsh check                 # TypeScript 类型检查
nsh build                 # 打包检查
nsh test App.test.tsx
nsh test CommandPalette.test.tsx
nsh test src/core/logic.test.ts
nsh test src/core/command-search.test.ts
nsh test src/core/fuzzy-match.test.ts
nsh test src/tools/all-tools.test.ts
nsh run --target macos    # 运行 macOS 开发宿主
```

其他桌面目标使用 `nsh run --target linux` 或 `nsh run --target windows`。打包当前平台的 macOS 应用：

```sh
nsh package --target macos --icon icons/app-icon.png
```

产物位于 `desktop/.nsh/out/豆包工具箱.app`（该目录不提交）。真实 macOS 视觉与 Python 集成巡测可单独运行：

```sh
nsh test e2e/visual-check.test.tsx --target macos
nsh test e2e/repo-macos.test.tsx --target macos
```

桌面版默认完全在本地计算，不需要网络。文件通过系统文件选择器读入内存；收藏和最近使用只保存工具 id。`工具一致性检查`、`清理报告`、`开发记录汇总` 会调用本机 `python3` 和原有只读脚本，需要在表单中填写仓库绝对路径；其余工具不依赖 Python。

原有 `tools/*.py`、两个离线 HTML 和 `web/` 页面暂时保留，便于命令行使用和逐项对照。

## 目录

- `desktop/`：NSH 桌面应用、纯函数逻辑、组件与测试。
- `web/`：前端页面与交互原型。
- `tools/`：可离线运行的浏览器小工具与 Python 命令行脚本。
- `tools/README.md`：命令行脚本与离线 HTML 小工具的运行方式、参数边界、退出码口径与标准库依赖说明。
- `docs/roadmap.md`：自主推进路线与待办顺序。
- `docs/changelog.md`：每轮提交记录。
- `docs/usage-boundaries.md`：工具离线范围、数据边界和扩展约束。
- `docs/design-notes.md`：项目判断、动机与本轮选择记录。
- `docs/round-2026-12-10.md`：2026-12-10 勾选示例页面与共享脚本的早期记录。
- `docs/offline-check-notes.md`：离线检查器覆盖范围与不在范围内事项说明。
- `docs/superpowers/specs/2026-12-12-command-palette-design.md`：命令面板与快捷搜索设计规格留档（2026-12-13 已实施）。
