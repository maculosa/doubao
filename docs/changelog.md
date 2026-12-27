## 2026-12-28 text_replace README 必需选项 --find 补入选项说明行

- 本轮思考：逐脚本核对 argparse `required=True` 选项与 `tools/README.md` 选项说明行后确认，`text_replace.py` 的 `--find` 在边界说明与示例命令中均有体现，但选项说明行只列出 `--replace`、`--ignore-case` 与 `--max`，未登记该必需选项；与其余命令行小节“必需选项在选项说明行列明”的口径不一致。本轮仅补齐文档选项条目，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`tools/README.md` 文本字面量替换小节选项说明行在 `--replace` 前补入 `--find`（必需；需要查找的字面量文本）；其余选项、边界说明与依赖行保持原样。
- 运行方式：`python3 tools/text_replace.py --text "apple apple" --find apple --replace banana`；本轮未新增命令、参数或页面入口。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 根 README 目录清单补入 tools/README.md

- 本轮思考：复核根 `README.md` 目录小节后确认，`tools/` 目录已列出，但 `tools/README.md`（命令行脚本与离线 HTML 小工具的运行方式、参数边界、退出码口径与标准库依赖说明）未在根目录清单中登记；Web 首页与一致性检查已引用该文件，根文档目录说明存在一处缺口。本轮仅补全目录清单条目，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：根 `README.md` 目录小节在 `tools/` 条目后补入 `tools/README.md` 说明条目；其余目录条目保持原样。
- 运行方式：`python3 tools/check_tools.py` 复核工具引用与本地链接；`python3 tools/cleanup_report.py` 复核候选文件与失效链接；本轮未新增命令、参数或页面入口。
- 校验：`check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善仓库目录文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 README 必需选项与子命令退出码 2 口径对齐

- 本轮思考：逐脚本核对 argparse 参数定义（`required=True` 选项与 `add_subparsers` 子命令）与 `tools/README.md` 边界说明后发现，账单分摊、百分比计算、随机选择、颜色转换与文本重复五个小节只描述了类型校验或运行时退出码，未明确缺失必需选项或子命令时同样由 argparse 以退出码 2 结束；本轮仅补齐这五处文档口径，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`tools/README.md` 账单分摊小节补注必需选项 `--total`、`--people`；百分比计算小节补注子命令缺失与各子命令必需选项缺失的退出码 2 口径；随机选择小节将 `--count` 缺失归入必需选项缺失说明；颜色转换小节补注 `rgb`、`hsl` 子命令必需通道选项；文本重复小节由“必需选项或位置参数”改为“缺少子命令 + 必需选项 `--count`”的准确表述。
- 运行方式：各命令行工具按既有 README 示例在本地运行；本轮未新增命令、参数或页面入口。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。