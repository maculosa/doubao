## 文本反转命令行工具

- 文件：`text_reverse.py`
- 反转字符顺序：`python3 tools/text_reverse.py characters --text "abc"`
- 反转行顺序：`python3 tools/text_reverse.py lines --file tools/README.md`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本重复命令行工具

- 文件：`text_repeat.py`
- 重复整段文本：`python3 tools/text_repeat.py text --text "ab" --count 3`
- 逐行重复：`python3 tools/text_repeat.py lines --file tools/README.md --count 2`
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；`--count` 重复次数须大于 0，越界时输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## JSON 格式化命令行工具

- 文件：`json_formatter.py`
- 格式化输出：`python3 tools/json_formatter.py format --text '{"b":2,"a":1}' --sort-keys`
- 压缩单行：`python3 tools/json_formatter.py minify --text '{"b":2,"a":1}' --sort-keys`
- 校验合法性：`python3 tools/json_formatter.py validate --text '{"a":1}'`
- 文件输入：`python3 tools/json_formatter.py format --file tools/sample.json`；`--indent` 选择缩进空格数，取值 `0`、`2` 或 `4`，默认 `2`。
- 选项：`--sort-keys` 开启后按对象键名排序输出，`format` 与 `minify` 子命令均支持；`validate` 仅校验合法性，不输出排序后的 JSON。
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错；JSON 文本存在语法解析错误时同样输出错误，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`json`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行去重命令行工具

- 文件：`line_dedupe.py`
- 去重直接输入文本：`python3 tools/line_dedupe.py --text "apple\nbanana\napple" --trim`
- 去重本地文件：`python3 tools/line_dedupe.py --file tools/README.md --ignore-case`
- 选项：`--ignore-case` 比较时忽略大小写（按 Unicode casefold 规范化后比较，覆盖非 ASCII 字符的大小写折叠，缺省关闭），`--trim` 去除行首尾空白（缺省关闭），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## Unix 时间戳转换命令行工具

- 文件：`timestamp_converter.py`
- 时间戳转日期时间：`python3 tools/timestamp_converter.py from-time 1796917404`
- 日期时间转时间戳：`python3 tools/timestamp_converter.py to-time 2026-12-11 --utc`
- 毫秒时间戳：`python3 tools/timestamp_converter.py from-time 1796917404000 --unit milliseconds`；`--unit` 缺省为秒 `seconds`。
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；时间戳须为可解析的数字，非数字由 argparse 类型校验报错并以退出码 2 结束；超出 `datetime` 可表示范围时输出错误信息并以退出码 1 结束；日期须为 `YYYY-MM-DD` 或 ISO 日期时间格式，格式错误同样由 argparse 报错并以退出码 2 结束；不带时区的时间按系统本地时区解析，`--utc` 时按 UTC 解析；日期时间转时间戳返回整数秒，小数秒向零取整。
- 依赖说明：仅使用 Python 标准库 `argparse` 和 `datetime`；本地时区由系统提供，不发起网络请求。
