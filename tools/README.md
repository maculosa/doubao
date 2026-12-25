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

## URL 百分号编解码命令行工具

- 文件：`url_codec.py`
- 编码文本：`python3 tools/url_codec.py encode "中文 空格"`
- 解码文本：`python3 tools/url_codec.py decode "%E4%B8%AD%E6%96%87%20%20%E7%A9%BA%E6%A0%BC"`
- 文件输入：`python3 tools/url_codec.py encode --file tools/README.md --safe /`；`--safe` 缺省为空字符串，仅保留默认不转义字符。
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供位置参数文本也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，命令行文本被忽略；文件不存在或不可读时同样报错退出；解码时无法解析的百分号序列原样保留，坏 UTF-8 字节使用替换字符，加号 `+` 保持原样、不转换为空格。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib`、`sys` 和 `urllib.parse`；只读本地输入，不发起网络请求。

## HTML 实体转义命令行工具

- 文件：`html_escape.py`
- 转义文本：`python3 tools/html_escape.py escape --text "<a>&"`
- 还原实体：`python3 tools/html_escape.py unescape --text "&lt;a&gt;&amp;"`
- 文件输入：`python3 tools/html_escape.py escape --file tools/README.md`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`html`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行排序命令行工具

- 文件：`line_sort.py`
- 普通排序：`python3 tools/line_sort.py --text "banana\napple\ncherry" --ignore-case`
- 数值排序：`python3 tools/line_sort.py --text "10\n2\n1" --numeric`
- 去重逆序：`python3 tools/line_sort.py --file tools/README.md --unique --reverse`
- 选项：`--reverse` 逆序（缺省关闭），`--ignore-case` 忽略大小写（按 Unicode casefold 规范化后比较，缺省关闭），`--numeric` 按数值排序（缺省关闭），`--unique` 排序前去重（缺省关闭），`--trim` 去除首尾空白（缺省关闭），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；`--numeric` 数值排序时，可解析为数值的行排在非数值行之前，数值之间按精确十进制比较，其余行按文本比较。
- 依赖说明：仅使用 Python 标准库 `argparse`、`decimal`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行换行命令行工具

- 文件：`line_wrap.py`
- 按宽度换行：`python3 tools/line_wrap.py --text "long text here" --width 30`
- 缩进输出：`python3 tools/line_wrap.py --text "long text here" --width 30 --indent "  "`
- 文件输入：`python3 tools/line_wrap.py --file tools/README.md --width 80`
- 选项：`--width` 每行最大字符宽度（缺省 `80`），`--indent` 每行开头缩进文本（缺省为空串），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；`--width` 为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；`--indent` 为普通字符串参数，不做整数类型校验；`--width` 换行宽度须大于 0，`--indent` 缩进长度不能达到或超过行宽，越界时输出错误信息并以退出码 1 结束；长度超过行宽的单个单词无法在空格处断开时，按字符拆分为多行；输入为空或仅含空行且未开启 `--keep-empty` 时不输出任何编号行，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行编号命令行工具

- 文件：`line_number.py`
- 编号直接输入文本：`python3 tools/line_number.py --text "banana\napple\ncherry"`
- 指定起始编号：`python3 tools/line_number.py --file tools/README.md --start 10`
- 跳过空行：`python3 tools/line_number.py --file tools/README.md --skip-empty`
- 选项：`--start` 起始编号（缺省 `1`）；`--width` 指定编号列宽度（缺省 `0`，按编号位数自动适配）；`--skip-empty` 跳过空行（缺省关闭，默认保留并编号空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；`--start`、`--width` 为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；`--start` 起始编号须大于或等于 1，`--width` 编号列宽度不能小于 0，越界时输出错误信息并以退出码 1 结束；输入为空且未开启 `--skip-empty` 时不输出任何编号行，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本字面量替换命令行工具

- 文件：`text_replace.py`
- 替换直接输入文本：`python3 tools/text_replace.py --text "apple apple" --find apple --replace banana`
- 替换本地文件：`python3 tools/text_replace.py --file tools/README.md --find old --replace new --ignore-case`
- 选项：`--replace` 指定替换文本（缺省为空字符串，即删除匹配片段），`--ignore-case` 忽略大小写，`--max` 限制最大替换次数（缺省 `0`，表示替换全部匹配）；查找内容与替换文本均按字面量处理，特殊字符以及替换文本中的 `$` 不会作为正则语法或反向引用解析。
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错；`--find` 查找内容不能为空，`--max` 不能小于 0（0 表示替换全部匹配），参数不合法时以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`re`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。
