## 2026-12-26 JSON --indent 子命令适用范围与时间戳非数字口径 README 细化

- 本轮思考：复核 `tools/json_formatter.py` 的子命令参数定义与 `tools/timestamp_converter.py` 的时间戳类型校验分支后确认，既有 README 的 JSON 小节把 `--indent` 描述为通用缩进选项，未写明该参数仅挂在 `format` 子命令上，`minify` 与 `validate` 不接受；时间戳小节既有“非数字由 argparse 类型校验报错”的措辞与源码一致，但行内句式与其他小节退出码 2 口径保持不完全统一。本轮在不改动脚本业务逻辑、参数与输出文案的前提下细化两处文档表述。
- 改动：`tools/README.md` JSON 格式化小节明确 `--indent` 仅 `format` 子命令持有、`minify` 与 `validate` 不接受；Unix 时间戳转换小节将非数字时间戳的退出码 2 句式对齐为“由 argparse 类型校验报错并以退出码 2 结束”；脚本源码、桌面逻辑、测试、页面与其他文档未改动。
- 运行方式：`python3 tools/json_formatter.py format --file tools/sample.json --indent 2`（仅 format 接受 `--indent`）；`python3 tools/timestamp_converter.py from-time abc`（非数字时间戳退出码 2）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 金额解析与参数校验退出码 README 口径细化