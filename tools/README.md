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

## 文本行过滤命令行工具

- 文件：`line_filter.py`
- 保留包含指定字面量的行：`python3 tools/line_filter.py --file tools/README.md --find choice_picker`
- 反向排除不匹配的行：`python3 tools/line_filter.py --file tools/README.md --find choice_picker --invert`
- 前缀匹配：`python3 tools/line_filter.py --file tools/README.md --find "##" --starts-with`；后缀匹配使用 `--ends-with`。
- 选项：`--ignore-case`（按 Unicode casefold 规范化后比较，缺省关闭）、`--trim`（缺省关闭）、`--invert` 反向排除匹配行（缺省关闭）、`--keep-empty` 保留空行（缺省关闭，默认跳过空行）；查找内容按字面量处理。`--starts-with` 与 `--ends-with` 为互斥匹配模式，同时指定时由 argparse 报错退出；两者均不指定时按包含匹配。
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本空白规范化命令行工具

- 文件：`text_normalize.py`
- 去除行首尾空白：`python3 tools/text_normalize.py --text "  apple  " --trim`
- 压缩连续空白：`python3 tools/text_normalize.py --text "apple   banana" --trim --collapse-spaces`
- 文件输入：`python3 tools/text_normalize.py --file tools/README.md --trim --keep-empty`
- 选项：`--trim` 去除行首尾空白（缺省关闭），`--collapse-spaces` 将连续空白压缩为单个空格（缺省关闭），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`re`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 表格列提取命令行工具

- 文件：`table_columns.py`
- 按表头提取列：`python3 tools/table_columns.py --file tools/sample.csv --header --columns name,city`
- 按列号提取列：`python3 tools/table_columns.py --file tools/sample.csv --columns 1,3 --tsv`
- 管道分隔输入：`python3 tools/table_columns.py --text "name|age\nAlice|30" --delimiter pipe --header --columns name`
- 选项：`--header` 将首行作为表头，`--delimiter` 选择逗号 `comma`、制表符 `tab` 或管道 `pipe`（默认逗号），`--tsv` 输出制表符分隔（缺省关闭，默认沿用输入分隔符），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错；`--columns` 至少提供一个列名或列号，表头模式下列名须存在于表头，非表头模式下列号须为从 1 开始的正整数，输入表格为空时输出错误信息，并以退出码 1 结束；`--keep-empty` 缺省关闭时仅排除空行（无单元格的行），一行各单元格均为空时仍保留；选中列在某行缺失对应单元格时，输出为空字符串，行内多余的尾随单元格不进入选中列。
- 依赖说明：仅使用 Python 标准库 `argparse`、`csv`、`io`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 表格行筛选命令行工具

- 文件：`table_row_filter.py`
- 按表头筛选行：`python3 tools/table_row_filter.py --file tools/sample.csv --header --column age --operator gte --value 25`
- 按表头筛选管道分隔文本：`python3 tools/table_row_filter.py --text "name|age\nAlice|30\nBob|22" --delimiter pipe --header --column name --operator contains --value ob`
- 选项：`--header` 将首行作为表头，`--delimiter` 选择逗号 `comma`、制表符 `tab` 或管道 `pipe`（默认逗号），`--ignore-case` 忽略大小写（缺省关闭），`--invert` 反向排除满足条件的行（缺省关闭），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）；文本比较使用 `equals`、`contains`、`starts-with`、`ends-with`，数值比较使用 `gt`、`gte`、`lt`、`lte`。
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；表头模式下列名须存在于表头，非表头模式下列号须为从 1 开始的正整数；`--keep-empty` 缺省关闭时仅排除空行（无单元格的行），一行各单元格均为空时仍保留；数值比较单元格无法解析为十进制数、输入表格为空时输出错误，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`csv`、`io`、`decimal`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 数值汇总命令行工具

- 文件：`number_stats.py`
- 统计逗号分隔数值：`python3 tools/number_stats.py --text "1,2,3,4,5"`
- 分号分隔并输出 JSON：`python3 tools/number_stats.py --text "10;20;30" --delimiter semicolon --json`
- 文件输入：`python3 tools/number_stats.py --file tools/sample.csv --skip-invalid`
- 统计内容：数量、总和、平均值、中位数、最小值和最大值。
- 选项：`--delimiter` 选择逗号 `comma`、换行 `newline`、空白 `space`、分号 `semicolon` 或制表符 `tab`（默认逗号）；`space` 按任意连续空白（空格、制表符、换行等）切分，连续空白只计为一个分隔符；`--skip-invalid` 跳过无法解析的非数值内容；`--json` 输出 JSON 统计结果。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错；数值条目先去除首尾空白，末尾百分号（`%`）去除后再解析为 Decimal；未开启 `--skip-invalid` 时，存在无法解析的非数值条目会报错退出；开启 `--skip-invalid` 后无效条目被跳过、不计入统计，输入为空或无法解析出任何数值时输出错误并以退出码 1 结束；可解析数值先按精确十进制升序排序，中位数在数值个数为奇数时取中间项、为偶数时取中间两项的平均值；总和、中位数、最小值与最大值按 Decimal 精确计算，平均值除法按 Decimal 默认 28 位有效数字精度保留；输出数值去除小数末尾多余的零，负零显示为 `0`。
- 依赖说明：仅使用 Python 标准库 `argparse`、`json`、`decimal`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## Unicode 字符信息命令行工具

- 文件：`char_inspector.py`
- 查看直接输入文本的字符编码：`python3 tools/char_inspector.py --text "A 你"`
- 文件输入：`python3 tools/char_inspector.py --file tools/README.md`
- 组合字符示例：`python3 tools/char_inspector.py --text "e\u0301"`；输出会分别列出基础字符与组合重音符号的码位。
- 输出内容：字符表示、Unicode 码位（U+ 十六进制与十进制）和字符名称；未命名控制字符或私有字符显示为 `<未命名字符>`。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`unicodedata`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行合并命令行工具

- 文件：`text_join.py`
- 逗号合并多行文本：`python3 tools/text_join.py --text "apple\nbanana\ncherry"`
- 管道分隔合并：`python3 tools/text_join.py --text "apple\nbanana" --separator-name pipe --trim`
- 文件输入：`python3 tools/text_join.py --file tools/README.md --literal-separator " | "`
- 选项：`--separator-name` 选择逗号 `comma`、空格 `space`、管道 `pipe`、制表符 `tab`、换行 `newline` 或分号 `semicolon`（默认逗号）；`--literal-separator` 指定字面量分隔符并覆盖命名分隔符；`--trim` 合并前去除行首尾空白（缺省关闭）；`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本拆分命令行工具

- 文件：`text_split.py`
- 逗号拆分直接输入文本：`python3 tools/text_split.py --text "apple,banana,cherry"`
- 管道拆分并输出 JSON：`python3 tools/text_split.py --text "apple|banana" --separator-name pipe --json`
- 文件输入：`python3 tools/text_split.py --file tools/README.md --literal-separator " | " --trim`
- 选项：`--separator-name` 选择逗号 `comma`、空格 `space`、管道 `pipe`、制表符 `tab`、换行 `newline` 或分号 `semicolon`（默认逗号）；`--literal-separator` 指定字面量分隔符并覆盖命名分隔符；`--trim` 拆分后去除条目首尾空白（缺省关闭）；`--keep-empty` 保留空条目（缺省关闭，默认跳过空条目）；`--json` 输出 JSON 数组（缺省关闭）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`json`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行统计命令行工具

- 文件：`text_count.py`
- 统计直接输入文本：`python3 tools/text_count.py --text $'apple\n\nbanana'`
- 空白感知空行统计：`python3 tools/text_count.py --text $'apple\n   \nbanana' --trim`
- 文件输入：`python3 tools/text_count.py --file tools/README.md --trim`
- 选项：`--trim` 判断空行前去除行首尾空白；统计输出仅含三行键值，不回显去除首尾空白后的文本行。
- 输出内容：三行 `total=`、`non_empty=`、`empty=` 键值，分别对应总行数、非空行数与空行数。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，文件不存在或不可读时以退出码 1 报错，不发起网络请求。

## 示例输入数据

- 文件：`sample.csv` 与 `sample.json`；`sample.csv` 为三行姓名、年龄、城市逗号分隔数据，`sample.json` 为一个含 `name`、`offline` 与 `features` 数组的 JSON 对象，供 JSON 格式化工具作为本地文件输入示例。
- 说明：两份文件均为纯文本示例数据，不参与工具计算；对应命令行也可改用 `--text` 直接输入等价内容。
