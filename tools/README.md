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
