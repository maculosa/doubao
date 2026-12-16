# 提交记录

## 2026-12-16 Unicode 组合字符文档示例补充

- 本轮思考：`char_inspector.py` 按 Unicode 码位逐个输出字符，README 此前只展示普通字母、空格与汉字；补充组合字符示例，可说明基础字符与组合重音符号会分别列出码位，避免把显示成一个字形的序列误读为单个字符。
- 改动：更新 `tools/README.md` 中 Unicode 字符工具的示例与输出边界说明；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/char_inspector.py --text "é"`；文件输入：`python3 tools/char_inspector.py --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译、组合字符 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档示例，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 HTML 还原文件示例补充

- 本轮思考：`html_escape.py` 已支持 `escape` 与 `unescape` 两种模式，但 README 只给出了文件转义示例；补充文件还原示例，可让两种模式的本地文件用法对应完整。
- 改动：更新 `tools/README.md` 中 HTML 实体工具的文件输入说明；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/html_escape.py escape --file tools/README.md`；`python3 tools/html_escape.py unescape --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译、HTML 转义与还原 CLI 示例、空白检查通过。
- 提交说明：仅完善命令行文档示例，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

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