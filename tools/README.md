## 可运行工具

## 单位换算器

- 文件：`unit-converter.html`
- 运行方式：用浏览器直接打开 `tools/unit-converter.html`，无需安装依赖、无需构建。
- 支持类别：长度、重量、温度。

## 离线秒表

- 文件：`stopwatch.html`
- 运行方式：用浏览器直接打开 `tools/stopwatch.html`，无需安装依赖、无需构建。
- 功能：开始、暂停、继续、重置与计圈记录。

## 账单分摊命令行工具

- 文件：`amount-splitter.py`
- 运行方式：`python3 tools/amount-splitter.py --total 128.60 --people 4`
- 可选参数：`--tip` 表示小费或服务费（缺省为 `0`），`--names` 按顺序指定分摊人员，多个姓名以空格分隔（逗号不会被拆分）。
- 边界说明：账单总额与小费不能为负数，分摊人数至少为 1；`--people` 为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；未提供姓名时自动按“成员 1”“成员 2”……顺序命名；`--names` 提供时数量须与人数一致；总额加小费后先按分取整，每人份额四舍五入到分，分摊尾差由最后一位成员承担；负数总额、负数小费、人数不足或姓名数量不符由 `parser.error` 以退出码 2 结束；`--total`、`--tip` 为 `type=Decimal`，输入无法解析为十进制数字时 Decimal 转换异常未在脚本内单独捕获，进程以未处理异常结束、退出码 1，并在标准错误输出 Python 回溯。
- 依赖说明：仅使用 Python 标准库，不需要安装第三方包。

## 进制转换命令行工具

- 文件：`number_base_converter.py`
- 运行方式：`python3 tools/number_base_converter.py 255 --from decimal --to hexadecimal`
- 支持基数：二进制、八进制、十进制、十六进制；`--from` 缺省为十进制 `decimal`，`--to` 缺省为二进制 `binary`。
- 示例：`python3 tools/number_base_converter.py 1010 --from binary --to decimal` 输出十进制 `10`。
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；`--from` 与 `--to` 为普通字符串参数（非 argparse `choices=` 枚举），仅接受二进制、八进制、十进制、十六进制及其别名（`bin`、`oct`、`dec`、`hex`）；数字字符须与源基数匹配，位置参数可带前导正负号；非法基数或非法字符时由脚本运行时输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库，不需要安装第三方包。

## 文本统计命令行工具

- 文件：`text_stats.py`
- 运行方式：`python3 tools/text_stats.py "Hello doubao"`
- 文件模式：`python3 tools/text_stats.py --file tools/README.md`
- 统计内容：行数、单词数、字符数、非空白字符数和 UTF-8 字节数。行数按 `splitlines()` 切分；单词按任意连续空白（空格、制表符等）切分，连续空白只计为一个分隔符，空文本单词数为 0；字符数按 Unicode 码点计数，UTF-8 字节数按编码后字节长度统计。
- 边界说明：未提供位置参数文本也未提供 `--file`，或两者同时提供时由 argparse 报错并以退出码 2 结束；文件不存在或不可读时输出错误信息，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库，不需要安装第三方包。
