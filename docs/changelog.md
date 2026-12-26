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
