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
