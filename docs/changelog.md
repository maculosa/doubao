# 提交记录

## 2026-12-16 工具选项文档补充

- 本轮思考：`text_join.py` 与 `text_split.py` 的文件示例均使用 `--literal-separator`；在 README 选项说明中补齐该参数，可明确字面量分隔符会覆盖 `--separator-name` 选择的内置分隔符。
- 改动：更新 `tools/README.md` 中文本行合并与文本拆分工具的选项说明；脚本业务逻辑未改动。
- 运行方式：`python3 tools/text_join.py --text "apple\nbanana" --literal-separator " | "`；`python3 tools/text_split.py --text "apple|banana" --literal-separator "|"`。
- 提交说明：仅完善本地命令行文档，不删除文件，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 历史文档恢复

- 本轮思考：此前文件写入误将本地绝对路径作为正文，导致 `tools/README.md` 与 `docs/changelog.md` 远程内容退化为路径字符串；本轮先恢复文档可读性，并核对脚本与 Web 文件未受影响。
- 改动：README 已在提交 `a6f51f8575b4991e945944c60ae5cbc96941c3f1` 恢复；本文件恢复标题、近期变更记录与本轮校验说明。本次恢复前的早期历史可通过提交 `03243f973bddce1c0cf0762b536366d4bae17cdb` 及其父提交链查看。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译、拆分 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅恢复并完善文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。
