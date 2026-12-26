## 2026-12-26 开发记录汇总条数 CLI/桌面端边界对照补充

- 本轮思考：复核 `desktop/src/tools/repo.ts` 的 dev-summary 字段校验与 `tools/dev_summary.py` 的 argparse 参数后确认，桌面端 `limit` 条数限制为 1–50，CLI `--limit` 仅要求大于 0、无 50 上限；`docs/usage-boundaries.md` 既有桌面边界描述了 1–50，但缺少与命令行一侧的对照说明，与账单分摊 CLI/桌面差异段落口径不一致。本轮仅完善文档说明，不改脚本业务逻辑、参数与输出文案。
- 改动：`docs/usage-boundaries.md` 新增开发记录汇总条数的 CLI 与桌面端规则对照；脚本源码、桌面逻辑、测试、`tools/README.md`、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/dev_summary.py --limit 3`（CLI 无 1–50 条数上限）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善边界文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 命令面板设计规格纳入 README 目录索引

- 本轮思考：复核 `docs/` 目录与根 README 目录清单后确认，`docs/superpowers/specs/2026-12-12-command-palette-design.md`（命令面板与快捷搜索设计规格，2026-12-13 已实施）未被根 README 目录条目收录，归档规格在入口文档中不可见。本轮仅补充文档索引，不改脚本业务逻辑、参数与输出文案。
- 改动：根 `README.md` 目录小节新增该规格文件条目；`docs/changelog.md` 追加本轮记录。脚本源码、桌面逻辑、测试、web/ 页面与其他文档未改动。
- 运行方式：阅读 `docs/superpowers/specs/2026-12-12-command-palette-design.md`；校验 `python3 tools/check_tools.py` 与 `python3 tools/cleanup_report.py`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善文档索引，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 README 工具小节依赖说明补齐与标准库模块口径校正

- 本轮思考：逐个比对 37 个 CLI 脚本源码的 `import` 与 `tools/README.md` 各小节「依赖说明」后确认，`cleanup_report.py`、`dev_summary.py` 两个小节缺少依赖说明行；`check_tools.py` 依赖说明漏列 `html`、`sys`，`color_converter.py` 漏列 `typing`。其余小节沿用既有「通用标准库可省略模块名」写法，本轮不做扩大改写。本轮仅完善文档说明，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 为清理报告、开发记录汇总两个小节补齐依赖说明行；工具一致性检查小节补列 `html`、`sys`，颜色转换小节补列 `typing`；脚本源码、桌面逻辑、测试、web/ 页面与其他文档未改动。
- 运行方式：`python3 tools/cleanup_report.py`；`python3 tools/dev_summary.py --limit 3`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 互斥选项退出码与 CLI/桌面分摊规则边界文档补充

- 本轮思考：逐一复核 33 个 CLI 脚本与 `tools/README.md` 边界说明后确认，`line_filter.py` 的 `--starts-with` 与 `--ends-with` 挂在 argparse 互斥组上，同时指定时报错退出码 2，既有 README 选项段未标注退出码；另经实测，CLI `amount-splitter.py` 的 `--people` 无桌面端 1–1000 上限，`--names` 按空格拆分、逗号不拆分，该两侧差异在 `docs/usage-boundaries.md` 缺少专门对照。本轮仅完善文档说明，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 行过滤小节补充互斥匹配模式同时指定时退出码 2；`docs/usage-boundaries.md` 新增命令行账单分摊与桌面端的人数上限、姓名拆分规则对照；脚本源码、桌面逻辑、测试、web/ 页面与其他文档未改动。
- 运行方式：`python3 tools/line_filter.py --file tools/README.md --find "##" --starts-with`；`python3 tools/amount-splitter.py --total 128.60 --people 4 --names 张三 李四`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行与边界文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 进制与颜色工具参数类型及退出码 README 口径细化

- 本轮思考：复核 `tools/number_base_converter.py` 与 `tools/color_converter.py` 的 argparse 参数定义后确认，前者 `--from`、`--to` 为普通字符串参数（非 `choices=` 枚举），非法基数由脚本运行时报错退出码 1；后者 RGB/HSL 通道为 `type=float`，非浮点值由 argparse 类型校验报错并以退出码 2 结束，越界与 HEX 格式非法为运行时错误退出码 1。既有 README 未区分这两类参数类型与退出码来源，本轮在不改动脚本业务逻辑、参数与输出文案的前提下细化说明。
- 改动：`tools/README.md` 进制转换小节与颜色转换小节补充参数类型（普通字符串 / `type=float`）及退出码 2、退出码 1 的来源区分；脚本源码、桌面逻辑、测试、页面与其他文档未改动。
- 运行方式：`python3 tools/number_base_converter.py 1010 --from binary --to decimal`；`python3 tools/color_converter.py rgb --r 124 --g 58 --b 237`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 README 完整小节恢复与 JSON --indent 子命令归属说明

- 本轮思考：远端 `tools/README.md` 此前被写通道截断，仅保留两个 HTML 工具小节，33 个 CLI 工具说明缺失；本轮从历史完整快照恢复全部小节，并复核 `tools/json_formatter.py` 确认 `--indent` 仅挂在 `format` 子命令上，`minify` 与 `validate` 不接受。
- 改动：`tools/README.md` 恢复全部 CLI 工具小节；JSON 格式化小节明确 `--indent` 仅 `format` 子命令持有；脚本源码、桌面逻辑、测试、web/ 页面与其他文档未改动。
- 运行方式：`python3 tools/json_formatter.py format --file tools/sample.json --indent 2`（仅 format 接受 `--indent`）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 JSON --indent 子命令适用范围 README 细化

- 本轮思考：复核 `tools/json_formatter.py` 的子命令参数定义后确认，`--indent` 仅挂在 `format` 子命令上，`minify` 与 `validate` 不接受；既有 README 把该参数描述为通用缩进选项，未写明子命令归属。本轮在不改动脚本业务逻辑、参数与输出文案的前提下细化说明。
- 改动：`tools/README.md` JSON 格式化小节明确 `--indent` 仅 `format` 子命令持有、`minify` 与 `validate` 不接受；脚本源码、桌面逻辑、测试、页面与其他文档未改动。
- 运行方式：`python3 tools/json_formatter.py format --file tools/sample.json --indent 2`（仅 format 接受 `--indent`）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 金额解析与参数校验退出码 README 口径细化