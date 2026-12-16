# 提交记录

## 2026-12-17 文本与表格工具文件读取错误处理批量补齐

- 本轮思考：此前 `text_case.py`、`text_case_convert.py`、`text_count.py`、`text_stats.py` 已对本地文件读取的 `OSError` 做捕获并以退出码 1 结束；其余带 `--file` 输入的文本、表格与随机选择脚本读取文件时会直接抛出未处理回溯，README 也未说明该失败边界。本轮沿用既有模式，为这一批脚本补齐错误处理，并在命令行文档中注明退出码行为。
- 改动：`tools/` 下 `line_sort.py`、`line_wrap.py`、`line_number.py`、`text_replace.py`、`line_filter.py`、`text_normalize.py`、`text_join.py`、`text_split.py`、`text_reverse.py`、`text_repeat.py`、`table_columns.py`、`table_row_filter.py`、`number_stats.py`、`choice_picker.py`、`char_inspector.py`、`word_frequency.py`、`html_escape.py`、`url_codec.py`、`line_dedupe.py`、`json_formatter.py` 在文件读取失败时输出错误信息并以退出码 1 结束；`tools/base64_codec.py` 将文件读取 `OSError` 纳入既有异常捕获；`tools/README.md` 在对应工具小节补充文件不可读边界说明；页面与其他脚本未改动。
- 运行方式：`python3 tools/line_sort.py --file tools/README.md --unique`；`python3 tools/choice_picker.py pick --file tools/sample.csv --seed 42`；`python3 tools/base64_codec.py encode --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译通过；缺失文件用例下各脚本均以退出码 1 报错；`git diff --check` 通过。
- 提交说明：仅完善脚本错误处理与命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。
