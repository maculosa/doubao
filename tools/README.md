## 摘要计算命令行工具

- 文件：`hash_digest.py`
- 计算文本摘要：`python3 tools/hash_digest.py text "Hello doubao"`
- 计算文件摘要：`python3 tools/hash_digest.py file tools/README.md --algorithm sha256`
- 支持算法：`sha256`、`sha1`、`md5`；默认使用 `sha256`。
- 边界说明：缺少子命令或位置参数由 argparse 报错并以退出码 2 结束；文件不存在、不是普通文件或不可读时输出错误信息，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`hashlib` 和 `pathlib`；摘要用于完整性核对，不作为密码存储方案。

## UUID 生成命令行工具

- 文件：`uuid_generator.py`
- 生成普通 UUID：`python3 tools/uuid_generator.py --count 3`
- 大写并去掉连字符：`python3 tools/uuid_generator.py --count 2 --uppercase --no-hyphens`
- 边界说明：默认输出小写带连字符的 UUID v4；`--uppercase` 转为大写，`--no-hyphens` 移除连字符输出 32 位十六进制字符串；`--count` 缺省为 `1`，取值范围为 1 到 100；超出范围时输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse` 和 `uuid`；随机标识在本地生成，不发起网络请求。

## 词频统计命令行工具

- 文件：`word_frequency.py`
- 统计直接输入文本：`python3 tools/word_frequency.py "apple banana apple orange banana apple" --top 3`
- 统计本地文件：`python3 tools/word_frequency.py --file tools/README.md --min-length 4`
- 选项：`--top` 控制展示数量（缺省 `10`），`--min-length` 过滤短片段长度（缺省 `1`），`--keep-case` 保留大小写，`--sort` 选择排序方式（缺省按词频 `count`，`alpha` 按名称排序）。
- 片段定义：统计片段为连续的字母、数字或汉字序列；下划线与其他非字词字符作为分隔符，不并入片段；未开启 `--keep-case` 时片段先转小写再计数。
- 边界说明：未提供位置参数文本也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，命令行文本被忽略；文件不存在或不可读时同样报错退出；`--top` 须大于 0，`--min-length` 不能小于 0，越界时输出错误信息并以退出码 1 结束；过滤后没有符合长度条件的片段时输出“没有符合条件的文本片段。”，不以非零退出码结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`collections.Counter`、`pathlib` 和 `re`；只读本地输入，不发起网络请求。

## Base64 编解码命令行工具

- 文件：`base64_codec.py`
- 编码文本：`python3 tools/base64_codec.py encode "Hello doubao"`
- 解码文本：`python3 tools/base64_codec.py decode SGVsbG8gZG91YmFv`
- 文件输入：`python3 tools/base64_codec.py encode --file tools/README.md`；解码文件：`python3 tools/base64_codec.py decode --file encoded.b64`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供位置参数文本也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 原始字节为准，命令行文本被忽略；文件不存在或不可读时同样报错；解码按标准字母表与末尾 `=` 填充严格校验，输入中的空格、换行等空白字符会被拒绝；输入不是标准 Base64，或解码结果不是合法 UTF-8 文本时同样输出错误，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`base64`、`binascii`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 颜色转换命令行工具

- 文件：`color_converter.py`
- HEX 转 RGB/HSL：`python3 tools/color_converter.py hex "#7c3aed"`
- RGB 转 HEX/HSL：`python3 tools/color_converter.py rgb --r 124 --g 58 --b 237`
- HSL 转 RGB/HEX：`python3 tools/color_converter.py hsl --h 261 --s 70 --l 58`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；RGB 通道须在 0–255、HSL 的 H 须在 0–360、S 与 L 须在 0–100；HEX 须为六位 `#RRGGBB` 或 `RRGGBB`；通道值不是数字由 argparse 类型校验报错，以退出码 2 结束；通道越界或 HEX 格式非法等运行时错误输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`colorsys`、`re` 和 `sys`；校验颜色通道范围，不发起网络请求。

## 文本大小写转换命令行工具

- 文件：`text_case.py`
- 转大写：`python3 tools/text_case.py upper --text "Hello Doubao"`
- 转小写：`python3 tools/text_case.py lower --text "Hello Doubao"`
- 标题格式：`python3 tools/text_case.py title --text "hello doubao"`
- 句首大写：`python3 tools/text_case.py capitalize --text "HELLO doubao"`
- 大小写互换：`python3 tools/text_case.py swap --text "Hello Doubao"`
- 文件输入：`python3 tools/text_case.py upper --file tools/README.md`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；支持本地 UTF-8 文件输入，不发起网络请求。

## 大小写转换命令行工具（子命令形式）

- 文件：`text_case_convert.py`
- 转大写：`python3 tools/text_case_convert.py upper --text "Hello Doubao"`
- 转小写：`python3 tools/text_case_convert.py lower --text "Hello Doubao"`
- 标题格式：`python3 tools/text_case_convert.py title --text "hello doubao"`
- 句首大写：`python3 tools/text_case_convert.py capitalize --text "HELLO doubao"`
- 大小写互换：`python3 tools/text_case_convert.py swap --text "Hello Doubao"`
- 文件输入：`python3 tools/text_case_convert.py upper --file tools/README.md`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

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
