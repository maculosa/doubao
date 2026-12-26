# 可运行工具

## URL 百分号编解码命令行工具

- 文件：`url_codec.py`
- 编码文本：`python3 tools/url_codec.py encode "中文 空格"`
- 解码文本：`python3 tools/url_codec.py decode "%E4%B8%AD%E6%96%87%20%20%E7%A9%BA%E6%A0%BC"`
- 文件输入：`python3 tools/url_codec.py encode --file tools/README.md --safe /`
- 边界说明：未提供位置参数文本也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出；解码时无法解析的百分号序列原样保留，坏 UTF-8 字节使用替换字符，加号 `+` 保持原样、不转换为空格。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib`、`sys` 和 `urllib.parse`；只读本地输入，不发起网络请求。

## HTML 实体转义命令行工具

- 文件：`html_escape.py`
- 转义 HTML 特殊字符：`python3 tools/html_escape.py escape --text "<p>Hello & welcome</p>"`
- 还原 HTML 实体：`python3 tools/html_escape.py unescape --text "&lt;p&gt;Hello &amp; welcome&lt;/p&gt;"`
- 文件输入：`python3 tools/html_escape.py escape --file tools/README.md`；还原文件：`python3 tools/html_escape.py unescape --file tools/README.md`
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`html`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行排序命令行工具

- 文件：`line_sort.py`
- 普通排序：`python3 tools/line_sort.py --text "banana\napple\ncherry" --ignore-case`
- 数值排序：`python3 tools/line_sort.py --text "10\n2\n1" --numeric`
- 去重逆序：`python3 tools/line_sort.py --file tools/README.md --unique --reverse`
- 选项：`--reverse` 逆序，`--ignore-case` 忽略大小写（按 Unicode casefold 规范化后比较），`--numeric` 按数值排序，`--unique` 排序前去重，`--trim` 去除首尾空白，`--keep-empty` 保留空行。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出；`--numeric` 数值排序时，可解析为数值的行排在非数值行之前，数值之间按精确十进制比较，其余行按文本比较。
- 依赖说明：仅使用 Python 标准库 `argparse`、`decimal`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行换行命令行工具

- 文件：`line_wrap.py`
- 按宽度换行：`python3 tools/line_wrap.py --text "long text here" --width 30`
- 缩进输出：`python3 tools/line_wrap.py --text "long text here" --width 30 --indent "  "`
- 文件输入：`python3 tools/line_wrap.py --file tools/README.md --width 80`
- 选项：`--keep-empty` 保留空行；默认跳过空行。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出；`--width` 换行宽度须大于 0，`--indent` 缩进长度不能达到或超过行宽，越界时输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行编号命令行工具

- 文件：`line_number.py`
- 编号直接输入文本：`python3 tools/line_number.py --text "banana\napple\ncherry"`
- 指定起始编号：`python3 tools/line_number.py --file tools/README.md --start 10`
- 跳过空行：`python3 tools/line_number.py --file tools/README.md --skip-empty`
- 选项：`--width` 指定编号列宽度；默认按编号位数自动适配。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出；`--start` 起始编号须大于或等于 1，`--width` 编号列宽度不能小于 0，越界时输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本字面量替换命令行工具

- 文件：`text_replace.py`
- 替换直接输入文本：`python3 tools/text_replace.py --text "apple apple" --find apple --replace banana`
- 替换本地文件：`python3 tools/text_replace.py --file tools/README.md --find old --replace new --ignore-case`
- 选项：`--ignore-case` 忽略大小写，`--max` 限制最大替换次数；查找内容与替换文本均按字面量处理，特殊字符以及替换文本中的 `$` 不会作为正则语法或反向引用解析。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错；`--find` 查找内容不能为空，`--max` 不能小于 0（0 表示替换全部匹配），参数不合法时以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`re`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行过滤命令行工具

- 文件：`line_filter.py`
- 保留包含指定字面量的行：`python3 tools/line_filter.py --file tools/README.md --find choice_picker`
- 反向排除不匹配的行：`python3 tools/line_filter.py --file tools/README.md --find choice_picker --invert`
- 前缀匹配：`python3 tools/line_filter.py --file tools/README.md --find "##" --starts-with`；后缀匹配使用 `--ends-with`。
- 选项：`--ignore-case`（按 Unicode casefold 规范化后比较）、`--trim`、`--keep-empty`；查找内容按字面量处理。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本空白规范化命令行工具

- 文件：`text_normalize.py`
- 去除行首尾空白：`python3 tools/text_normalize.py --text "  apple  " --trim`
- 压缩连续空白：`python3 tools/text_normalize.py --text "apple   banana" --trim --collapse-spaces`
- 文件输入：`python3 tools/text_normalize.py --file tools/README.md --trim --keep-empty`
- 选项：`--trim` 去除行首尾空白，`--collapse-spaces` 将连续空白压缩为单个空格，`--keep-empty` 保留空行。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`re`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。
