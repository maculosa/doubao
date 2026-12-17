# 提交记录

## 2026-12-17 时间戳转换工具时区解析与超范围边界说明补齐

- 本轮思考：`timestamp_converter.py` 的 `to-time` 支持 `--utc` 与本地时区两种解析方式，`from-time` 对超出可转换范围的时间戳以退出码 1 报错；README 此前只列出命令示例，未写明时区解析规则与超范围失败边界。本轮在不改动脚本业务逻辑的前提下补齐命令行文档说明，使示例与实际参数行为对应完整。
- 改动：`tools/README.md` 时间戳转换小节补充 `--utc` 按 UTC 解析、未带时区且未指定 `--utc` 时按本地时区解析，以及时间戳超出可转换范围时输出错误信息并以退出码 1 结束的边界说明；脚本参数、输出文案、页面与其他文档未改动。
- 运行方式：`python3 tools/timestamp_converter.py to-time 2026-12-11 --utc`；`python3 tools/timestamp_converter.py to-time 2026-12-11`；`python3 tools/timestamp_converter.py from-time 1796917404000 --unit milliseconds`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`timestamp_converter.py` `py_compile` 通过；UTC、本地时区与毫秒时间戳 CLI 示例本地运行结果与 README 描述一致。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 账单分摊、进制转换、百分比与整数分析工具文档边界补齐

- 本轮思考：`amount-splitter.py`、`number_base_converter.py`、`percent_calculator.py`、`number_inspector.py` 四个脚本此前 README 只列出基础命令，未写明参数别名、拒绝条件、尾差归属与标准库依赖；本轮在不改动脚本业务逻辑的前提下补齐命令行文档说明，使示例与实际参数行为对应完整。
- 改动：`tools/README.md` 账单分摊小节补充小费与姓名示例、姓名数量一致性与尾差归属说明；进制转换小节补充基数别名与解析失败退出码；百分比小节补充零值拒绝条件与无效数字退出码；整数分析小节补充正整数输入边界；各小节依赖说明对齐到实际标准库模块。
- 运行方式：`python3 tools/amount-splitter.py --total 128.60 --people 4 --tip 12 --names 张三 李四 王五 赵六`；`python3 tools/number_base_converter.py 1010 --from binary --to decimal`；`python3 tools/percent_calculator.py ratio --part 12 --whole 48`；`python3 tools/number_inspector.py lcm 12 18`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；四个脚本 `py_compile` 通过；上述 CLI 示例本地运行结果与 README 描述一致。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 摘要计算工具文件读取错误处理与边界说明补齐

- 本轮思考：`hash_digest.py` 的 `handle_file` 此前只判断了文件是否存在、是否为普通文件，打开读取阶段遇到权限不足等 `OSError` 会直接抛出未处理回溯；README 摘要小节也未写明该失败边界。本轮沿用其他带文件输入工具的既有模式，补齐读取异常捕获，并在命令行文档中注明退出码行为。
- 改动：`tools/hash_digest.py` 在 `digest_file` 读取抛出 `OSError` 时输出错误信息并以退出码 1 结束；`tools/README.md` 摘要计算小节补一条文件不可读边界说明；脚本参数、输出文案、页面与其他文档未改动。
- 运行方式：`python3 tools/hash_digest.py file tools/README.md --algorithm sha256`；缺失文件用例：`python3 tools/hash_digest.py file tools/nope.md`。
- 校验：`python3 -m py_compile tools/hash_digest.py` 通过；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；缺失文件与不可读文件用例均以退出码 1 报错。
- 提交说明：仅完善脚本错误处理与命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 文本与表格工具文件读取错误处理批量补齐

- 本轮思考：此前 `text_case.py`、`text_case_convert.py`、`text_count.py`、`text_stats.py` 已对本地文件读取的 `OSError` 做捕获并以退出码 1 结束；其余带 `--file` 输入的文本、表格与随机选择脚本读取文件时会直接抛出未处理回溯，README 也未说明该失败边界。本轮沿用既有模式，为这一批脚本补齐错误处理，并在命令行文档中注明退出码行为。
- 改动：`tools/` 下 `line_sort.py`、`line_wrap.py`、`line_number.py`、`text_replace.py`、`line_filter.py`、`text_normalize.py`、`text_join.py`、`text_split.py`、`text_reverse.py`、`text_repeat.py`、`table_columns.py`、`table_row_filter.py`、`number_stats.py`、`choice_picker.py`、`char_inspector.py`、`word_frequency.py`、`html_escape.py`、`url_codec.py`、`line_dedupe.py`、`json_formatter.py` 在文件读取失败时输出错误信息并以退出码 1 结束；`tools/base64_codec.py` 将文件读取 `OSError` 纳入既有异常捕获；`tools/README.md` 在对应工具小节补充文件不可读边界说明；页面与其他脚本未改动。
- 运行方式：`python3 tools/line_sort.py --file tools/README.md --unique`；`python3 tools/choice_picker.py pick --file tools/sample.csv --seed 42`；`python3 tools/base64_codec.py encode --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译通过；缺失文件用例下各脚本均以退出码 1 报错；`git diff --check` 通过。
- 提交说明：仅完善脚本错误处理与命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。


## 2026-12-17 大小写转换工具文件读取错误处理补充

- 本轮思考：`text_case.py` 与 `text_case_convert.py` 读取本地文件时此前未捕获 `OSError`，文件不存在或不可理会直接抛出未处理回溯；README 也未说明该失败边界。补齐错误处理并在文档中注明退出码，可与上一轮 `text_count.py` 的错误处理方式保持一致。
- 改动：`tools/text_case.py`、`tools/text_case_convert.py` 在文件读取失败时输出错误信息并以退出码 1 结束；`tools/README.md` 在两个大小写工具小节各补一条文件不可读边界说明；页面与其他脚本未改动。
- 运行方式：`python3 tools/text_case.py upper --file tools/README.md`；`python3 tools/text_case_convert.py lower --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译、两条大小写 CLI 示例、缺失文件退出码与 `git diff --check` 通过。
- 提交说明：仅完善脚本错误处理与命令行文档边界说明，不删除文件，不强制推送，不写入密钥或凭证。

## 2026-12-17 文本行统计工具文件读取错误处理与示例补充

- 本轮思考：`text_count.py` 此前读取本地文件时未捕获 `OSError`，文件不存在或不可读会直接抛出未处理异常；同时 README 多行文本示例使用普通双引号，Shell 下 `\n` 不会被解释为换行。补齐错误处理并改用 ANSI-C 引用写法，可让示例与实际行为一致。
- 改动：`tools/text_count.py` 在文件读取失败时输出错误信息并以退出码 1 结束；`tools/README.md` 更新多行示例引用写法与文件读取失败的边界说明；页面与其他脚本未改动。
- 运行方式：`python3 tools/text_count.py --text $'apple\n\nbanana'`；`python3 tools/text_count.py --file tools/README.md --trim`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译、文本行统计 CLI 示例、缺失文件退出码与 `git diff --check` 通过。
- 提交说明：仅完善脚本错误处理与命令行文档示例，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 清理报告根目录参数文档补充

- 本轮思考：`cleanup_report.py` 支持 `--root` 指定仓库根目录，README 此前只说明默认按脚本位置推断；补齐参数说明，可与其他检查脚本的根目录用法对应。
- 改动：更新 `tools/README.md` 中清理报告工具的选项说明；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/cleanup_report.py --root .`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译、清理报告 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档选项说明，不删除文件，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 文本大小写工具文件输入示例补充

- 本轮思考：`text_case.py` 已支持 `--file` 读取本地 UTF-8 文本，但 README 此前只列出命令行文本示例；补齐文件输入命令，可让两种输入方式的用法对应完整。
- 改动：更新 `tools/README.md` 中文本大小写转换工具的文件输入示例；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/text_case.py upper --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译、大小写 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档示例，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 随机选择与 JSON 工具文件输入文档补充

- 本轮思考：`choice_picker.py` 与 `json_formatter.py` 均支持本地文件输入，但 README 此前只给出命令行文本示例；补齐文件输入示例，并说明 `json_formatter.py` 的 `--indent` 缩进取值，可让两种输入方式的用法对应完整。
- 改动：更新 `tools/README.md` 中随机选择与 JSON 格式化工具的示例和选项说明；新增 `tools/sample.json` 作为 JSON 文件输入示例数据；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/choice_picker.py pick --file tools/sample.csv --seed 42`；`python3 tools/json_formatter.py format --file tools/sample.json --indent 4`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译、两条 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档示例与示例数据，不删除文件，不强制推送，不写入密钥或凭证。

## 2026-12-16 数值汇总工具选项文档补充

- 本轮思考：`number_stats.py` 支持 `--delimiter`、`--skip-invalid` 与 `--json`，README 示例已展示这些参数，但选项说明此前只列出统计内容；补齐参数含义与分隔符取值，可避免使用者不清楚非数值内容的处理方式。
- 改动：更新 `tools/README.md` 中数值汇总工具的选项说明；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/number_stats.py --text "10;20;30" --delimiter semicolon --json`；`python3 tools/number_stats.py --file tools/sample.csv --skip-invalid`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译、数值汇总 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档选项说明，不删除文件，不强制推送，不写入密钥或凭证。

## 2026-12-16 表格工具分隔符选项文档补充

- 本轮思考：`table_columns.py` 与 `table_row_filter.py` 均支持 `--delimiter` 选择逗号、制表符或管道分隔符，README 的选项说明此前遗漏该参数；补齐后可与现有管道分隔示例对应，避免使用者误以为只能通过示例中的写法指定分隔符。
- 改动：更新 `tools/README.md` 中表格列提取与表格行筛选工具的选项说明；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/table_columns.py --text "name|age\nAlice|30" --delimiter pipe --header --columns name`；`python3 tools/table_row_filter.py --text "name|age\nAlice|30\nBob|22" --delimiter pipe --header --column name --operator contains --value ob`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件，失效链接 0；Python 编译、表格 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档选项说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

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
