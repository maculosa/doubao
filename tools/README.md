# 可运行工具

## 表格列提取命令行工具

- 文件：`table_columns.py`
- 按表头提取列：`python3 tools/table_columns.py --file tools/sample.csv --header --columns name,city`
- 按列号提取列：`python3 tools/table_columns.py --file tools/sample.csv --columns 1,3 --tsv`
- 管道分隔输入：`python3 tools/table_columns.py --text "name|age\nAlice|30" --delimiter pipe --header --columns name`
- 选项：`--header` 将首行作为表头，`--delimiter` 选择逗号 `comma`、制表符 `tab` 或管道 `pipe`（默认逗号），`--tsv` 输出制表符分隔，`--keep-empty` 保留空行。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错；`--columns` 至少提供一个列名或列号，表头模式下列名须存在于表头，非表头模式下列号须为从 1 开始的正整数，输入表格为空时输出错误信息，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`csv`、`io`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 表格行筛选命令行工具

- 文件：`table_row_filter.py`
- 按表头筛选行：`python3 tools/table_row_filter.py --file tools/sample.csv --header --column age --operator gte --value 25`
- 按表头筛选管道分隔文本：`python3 tools/table_row_filter.py --text "name|age\nAlice|30\nBob|22" --delimiter pipe --header --column name --operator contains --value ob`
- 选项：`--header` 将首行作为表头，`--delimiter` 选择逗号 `comma`、制表符 `tab` 或管道 `pipe`（默认逗号），`--ignore-case` 忽略大小写，`--invert` 反向排除满足条件的行，`--keep-empty` 保留空行；数值比较使用 `gt`、`gte`、`lt`、`lte`。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错；表头模式下列名须存在于表头，非表头模式下列号须为从 1 开始的正整数；数值比较单元格无法解析为十进制数、输入表格为空时输出错误信息，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`csv`、`io`、`decimal`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 数值汇总命令行工具

- 文件：`number_stats.py`
- 统计逗号分隔数值：`python3 tools/number_stats.py --text "1,2,3,4,5"`
- 分号分隔并输出 JSON：`python3 tools/number_stats.py --text "10;20;30" --delimiter semicolon --json`
- 文件输入：`python3 tools/number_stats.py --file tools/sample.csv --skip-invalid`
- 统计内容：数量、总和、平均值、中位数、最小值和最大值。
- 选项：`--delimiter` 选择逗号 `comma`、换行 `newline`、空白 `space`、分号 `semicolon` 或制表符 `tab`（默认逗号）；`--skip-invalid` 跳过无法解析的非数值内容；`--json` 输出 JSON 统计结果。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错；未开启 `--skip-invalid` 时，存在无法解析的非数值条目会报错退出；开启 `--skip-invalid` 后无效条目被跳过、不计入统计，输入为空或无法解析出任何数值时输出错误信息并以退出码 1 结束；可解析数值先按精确十进制升序排序，中位数在数值个数为奇数时取中间项、为偶数时取中间两项的平均值；总和、中位数、最小值与最大值按 Decimal 精确计算，平均值除法按 Decimal 默认 28 位有效数字精度保留；输出数值去除小数末尾多余的零，负零显示为 `0`。
- 依赖说明：仅使用 Python 标准库 `argparse`、`json`、`decimal`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## Unicode 字符信息命令行工具

- 文件：`char_inspector.py`
- 查看直接输入文本的字符编码：`python3 tools/char_inspector.py --text "A 你"`
- 文件输入：`python3 tools/char_inspector.py --file tools/README.md`
- 组合字符示例：`python3 tools/char_inspector.py --text "e\u0301"`；输出会分别列出基础字符与组合重音符号的码位。
- 输出内容：字符表示、Unicode 码位（U+ 十六进制与十进制）和字符名称；未命名控制字符或私有字符显示为 `<未命名字符>`。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`unicodedata`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行合并命令行工具

- 文件：`text_join.py`
- 逗号合并多行文本：`python3 tools/text_join.py --text "apple\nbanana\ncherry"`
- 管道分隔合并：`python3 tools/text_join.py --text "apple\nbanana" --separator-name pipe --trim`
- 文件输入：`python3 tools/text_join.py --file tools/README.md --literal-separator " | "`
- 选项：`--separator-name` 选择逗号、空格、管道、制表符、换行或分号；`--literal-separator` 指定字面量分隔符并覆盖命名分隔符；`--trim` 合并前去除行首尾空白；`--keep-empty` 保留空行。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本拆分命令行工具

- 文件：`text_split.py`
- 逗号拆分直接输入文本：`python3 tools/text_split.py --text "apple,banana,cherry"`
- 管道拆分并输出 JSON：`python3 tools/text_split.py --text "apple|banana" --separator-name pipe --json`
- 文件输入：`python3 tools/text_split.py --file tools/README.md --literal-separator " | " --trim`
- 选项：`--separator-name` 选择逗号、空格、管道、制表符、换行或分号；`--literal-separator` 指定字面量分隔符并覆盖命名分隔符；`--trim` 拆分后去除条目首尾空白；`--keep-empty` 保留空条目；`--json` 输出 JSON 数组。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`json`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行统计命令行工具

- 文件：`text_count.py`
- 统计直接输入文本：`python3 tools/text_count.py --text $'apple\n\nbanana'`
- 空白感知空行统计：`python3 tools/text_count.py --text $'apple\n   \nbanana' --trim`
- 文件输入：`python3 tools/text_count.py --file tools/README.md --trim`
- 选项：`--trim` 判断空行前去除行首尾空白，并输出去除首尾空白后的行。
- 输出内容：总行数、非空行数与空行数。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，文件读取失败时以非零退出码报错，不发起网络请求。

## 示例输入数据

- 文件：`sample.csv`
- 内容：三行人员表格数据，表头为 `name,age,city`（Alice 30 Beijing、Bob 22 Shanghai、Carol 28 Guangzhou），供表格列提取、表格行筛选与数值汇总等工具作为本地文件输入示例。
- 文件：`sample.json`
- 内容：简单 JSON 对象，包含 `name`、`offline` 与 `features` 数组，供 JSON 格式化工具作为本地文件输入示例。
- 说明：两份文件均为纯文本示例数据，不参与工具计算；对应命令行也可改用 `--text` 直接输入等价内容。
