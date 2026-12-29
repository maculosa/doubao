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
- 边界说明：缺少必需选项（`--total`、`--people`）由 argparse 报错并以退出码 2 结束；账单总额与小费不能为负数，分摊人数至少为 1；`--people` 为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；未提供姓名时自动按“成员 1”“成员 2”……顺序命名；`--names` 提供时数量须与人数一致；总额加小费后先按分取整，每人份额四舍五入到分，分摊尾差由最后一位成员承担；负数总额、负数小费、人数不足或姓名数量不符由 `parser.error` 以退出码 2 结束；`--total`、`--tip` 为 `type=Decimal`，输入无法解析为十进制数字时 Decimal 转换异常未在脚本内单独捕获，进程以未处理异常结束、退出码 1，并在标准错误输出 Python 回溯。
- 依赖说明：仅使用 Python 标准库 `argparse`、`sys` 和 `decimal`（Decimal、ROUND_HALF_UP）；只读本地输入，不发起网络请求。

## 进制转换命令行工具

- 文件：`number_base_converter.py`
- 运行方式：`python3 tools/number_base_converter.py 255 --from decimal --to hexadecimal`
- 支持基数：二进制、八进制、十进制、十六进制；`--from` 缺省为十进制 `decimal`，`--to` 缺省为二进制 `binary`。
- 示例：`python3 tools/number_base_converter.py 1010 --from binary --to decimal` 输出十进制 `10`。
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；`--from` 与 `--to` 为普通字符串参数（非 argparse `choices=` 枚举），仅接受二进制、八进制、十进制、十六进制及其别名（`bin`、`oct`、`dec`、`hex`）；数字字符须与源基数匹配，位置参数可带前导正负号；非法基数或非法字符时由脚本运行时输出错误信息并以退出码 1 结束；整数解析使用 Python `int`，不设位数上限，可处理超出 Number 安全整数范围的大整数。
- 依赖说明：仅使用 Python 标准库 `argparse` 和 `sys`；只读本地输入，不发起网络请求。

## 文本统计命令行工具

- 文件：`text_stats.py`
- 运行方式：`python3 tools/text_stats.py "Hello doubao"`
- 文件模式：`python3 tools/text_stats.py --file tools/README.md`
- 统计内容：行数、单词数、字符数、非空白字符数和 UTF-8 字节数。行数按 `splitlines()` 切分；单词按任意连续空白（空格、制表符等）切分，连续空白只计为一个分隔符，空文本单词数为 0；字符数按 Unicode 码点计数，UTF-8 字节数按编码后字节长度统计。
- 边界说明：未提供位置参数文本也未提供 `--file`，或两者同时提供时由 argparse 报错并以退出码 2 结束；文件不存在或不可读时输出错误信息，并以退出码 1 结束；空字符串输入输出五项零值统计，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 百分比计算命令行工具

- 文件：`percent_calculator.py`
- 计算百分比：`python3 tools/percent_calculator.py of --number 240 --percent 15`
- 计算变化率：`python3 tools/percent_calculator.py change --old 80 --new 100`
- 计算占比：`python3 tools/percent_calculator.py ratio --part 12 --whole 48`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；各子命令的必需选项（`of` 的 `--number`、`--percent`，`change` 的 `--old`、`--new`，`ratio` 的 `--part`、`--whole`）缺失时同样以退出码 2 结束；输入须为可解析的十进制数字；计算变化率时旧值不能为 0，计算占比时整体数值不能为 0；无效数字、旧值为 0、整体为 0 均经 `argparse.ArgumentTypeError` 后由 `parser.error` 以退出码 2 结束；展示的数值与结果均按 ROUND_HALF_UP 四舍五入保留两位小数。
- 依赖说明：仅使用 Python 标准库 `argparse`、`sys` 和 `decimal`（Decimal、InvalidOperation、ROUND_HALF_UP）做精确小数处理；只读本地输入，不发起网络请求，不需要安装第三方包。

## 整数分析命令行工具

- 文件：`number_inspector.py`
- 分析因数、质数与质因数分解：`python3 tools/number_inspector.py inspect 24`
- 计算最大公约数：`python3 tools/number_inspector.py gcd 12 18`
- 计算最小公倍数：`python3 tools/number_inspector.py lcm 12 18`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；`inspect`、`gcd`、`lcm` 的位置参数均须为大于 0 的整数；非整数（无法解析为整数）与非正数（小于或等于 0）都经 `argparse.ArgumentTypeError` 由 argparse 报错，以退出码 2 结束。
- 依赖说明：仅使用 Python 标准库 `argparse` 与 `math`；输入必须为大于 0 的整数，只读本地输入，不发起网络请求。

## 工具一致性检查命令行工具

- 文件：`check_tools.py`
- 运行方式：`python3 tools/check_tools.py`
- 检查内容：README 引用文件是否存在、首页与勾选页面的工具入口、本地链接和脚本引用是否可解析、HTML 根元素是否声明 `lang`、页面是否存在且仅存在一个 `<main>` 主地标、页面是否声明非空 `charset` 字符编码、`description`、`viewport`、`color-scheme` 与 `theme-color` 元信息、页面是否声明非空 `<title>` 标题、标题层级是否非空、仅有一个一级标题且不跳级、按钮是否显式声明 `type="button"`、按钮是否具有可读文本或无障碍名称、链接是否具有可读文本或无障碍名称、输入与选择控件是否有关联标签或无障碍名称、图片是否声明 `alt` 属性（装饰图片可使用空 `alt`）、`<label>` 是否具有可读文本或无障碍名称、`<label>` 的 `for` 是否指向存在的输入控件、`aria-labelledby` 引用的元素 id 是否存在、`aria-describedby` 引用的元素 id 是否存在、`aria-label` 属性是否非空、`aria-pressed` 取值是否为 `true` 或 `false`、`aria-live` 取值是否为 `off`、`polite` 或 `assertive`、`aria-hidden` 取值是否为 `true` 或 `false`、`aria-expanded` 取值是否为 `true`、`false` 或 `undefined`、`aria-checked` 取值是否为 `true`、`false`、`mixed` 或 `undefined`、`aria-orientation` 取值是否为 `horizontal`、`vertical` 或 `undefined`、`aria-current` 取值是否为 `page`、`step`、`location`、`date`、`time`、`true` 或 `false`、`aria-invalid` 取值是否为 `true`、`false`、`grammar`、`spelling` 或 `undefined`、`aria-disabled` 取值是否为 `true`、`false` 或 `undefined`、`aria-required` 取值是否为 `true`、`false` 或 `undefined`、`aria-busy` 取值是否为 `true` 或 `false`、`aria-readonly` 取值是否为 `true` 或 `false`、`role` 是否使用标准 WAI-ARIA 角色名、内部 `#anchor` 链接是否指向存在的元素 id、页面内元素 id 是否唯一、离线页面是否通过脚本、样式、图片、内嵌框架、音频、视频、嵌入对象或轨道引用外部网络资源，并检查标签属性中的 `data`、`poster`、`srcset` 以及内联样式块和样式属性中的 `url()`、`@import` 资源地址、Python 脚本是否包含 shebang、Python 源码是否可解析。
- 可选参数：`--root` 指定其他仓库根目录；默认按脚本位置推断。
- 边界说明：全部检查通过时退出码 0；存在引用缺失、链接不可解析、HTML 或脚本校验错误时，错误信息输出到标准错误并以退出码 1 结束；无法识别的选项或 `--root` 参数缺失由 argparse 报错并以退出码 2 结束；脚本只读检查，不修改任何文件。
- 依赖说明：仅使用 Python 标准库 `argparse`、`ast`、`html`、`pathlib`、`re` 和 `sys`；只读本地输入，不发起网络请求，不执行脚本业务逻辑。

## 清理报告命令行工具

- 文件：`cleanup_report.py`
- 运行方式：`python3 tools/cleanup_report.py`
- 报告内容：检查页面与文档引用的本地链接是否存在，并列出 `tools/`、`web/` 中未被入口文档引用的候选文件。
- 可选参数：`--root` 指定其他仓库根目录；默认按脚本位置推断。
- 边界说明：存在失效本地链接时输出错误信息并以退出码 1 结束；无失效链接时退出码 0，未被入口文档引用的候选文件仅作为人工复核候选列出，不影响退出码；无法识别的选项或 `--root` 参数缺失由 argparse 报错并以退出码 2 结束；脚本只输出报告，不删除文件。
- 依赖说明：仅使用 Python 标准库 `argparse`、`os`、`pathlib`、`re` 和 `sys`；只读本地输入，不发起网络请求。

## 开发记录汇总命令行工具

- 文件：`dev_summary.py`
- 运行方式：`python3 tools/dev_summary.py`
- 报告内容：统计 `tools/` 与 `web/` 下的脚本和页面文件，并展示 `docs/changelog.md` 中最近几条变更记录。
- 可选参数：`--limit` 调整记录条数（缺省 `3`）；`--json` 输出结构化结果；`--root` 指定其他仓库根目录。
- 边界说明：`--limit` 须为大于 0 的整数；`--limit` 非整数由 argparse 报错并以退出码 2 结束，取值小于 1 为运行时错误并以退出码 1 结束；仓库根目录、`tools/`、`web/` 或 changelog 文件不存在时脚本仅跳过对应统计，不报错退出；只读取文件和变更记录，不修改文档、不删除文件。
- 依赖说明：仅使用 Python 标准库 `argparse`、`json`、`pathlib`、`re`、`sys` 和 `typing`（Dict、List、Optional）；只读本地输入，不发起网络请求。

## 日期计算命令行工具

- 文件：`date_calculator.py`
- 计算日期差：`python3 tools/date_calculator.py diff 2026-12-01 2026-12-10`
- 日期偏移：`python3 tools/date_calculator.py add 2026-12-10 14`；负数表示向前偏移。
- 计算年龄：`python3 tools/date_calculator.py age 2024-02-29 --today 2026-12-10`；`--today` 留空时默认使用系统当天日期。
- 日期差输出：除相差天数外，相差天数满 7 天及以上时额外输出一行“约 X 周 Y 天”的整周余数说明；不足整周时只输出相差天数。
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；日期必须为 `YYYY-MM-DD` 格式；日期格式错误、偏移天数非整数由 `argparse.ArgumentTypeError` 经 argparse 报错，以退出码 2 结束；生日晚于参考日期、日期偏移结果超出 `datetime` 可表示范围（`OverflowError`）为运行时错误，以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`calendar`、`datetime`（date、timedelta）和 `sys`；只读本地输入，不发起网络请求。

## 随机选择命令行工具

- 文件：`choice_picker.py`
- 随机选择一项：`python3 tools/choice_picker.py pick --items 早饭,午饭,晚饭 --seed 42`
- 抽取不重复多项：`python3 tools/choice_picker.py sample --items 一,二,三,四 --count 2 --seed 42`
- 打乱顺序：`python3 tools/choice_picker.py shuffle --items 早饭,午饭,晚饭 --seed 42`
- 文件候选项：`python3 tools/choice_picker.py pick --file tools/sample.csv --seed 42`；每行一个候选项，去除首尾空白，空白行被忽略。
- 候选项拆分：`--items` 仅按英文逗号拆分，去除首尾空白并忽略空项；候选项字符串内的换行符不会按行拆分（桌面端优先按换行拆分，两侧规则不同）；`--items` 与 `--file` 同时提供时候选项合并，文件候选项在前、命令行候选项在后。
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；`sample` 子命令缺少必需的 `--count`（必需选项缺失）时同样以退出码 2 结束；未提供 `--items` 也未提供 `--file`，或两者解析后均无有效候选项时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出；`sample` 子命令的 `--count` 为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；`--count` 须大于 0 且不能超过候选项数量，越界时输出错误信息并以退出码 1 结束；`--seed` 接受整数种子，填写后同一候选项集合与同一子命令的结果可复现，留空时使用系统随机源；种子不是整数时由 argparse 报错并以退出码 2 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib`、`random` 和 `sys`；只读本地输入，指定 `--seed` 后结果可复现，不发起网络请求。

## 摘要计算命令行工具

- 文件：`hash_digest.py`
- 计算文本摘要：`python3 tools/hash_digest.py text "Hello doubao"`
- 计算文件摘要：`python3 tools/hash_digest.py file tools/README.md --algorithm sha256`
- 支持算法：`sha256`、`sha1`、`md5`；默认使用 `sha256`。
- 边界说明：缺少子命令或位置参数由 argparse 报错并以退出码 2 结束；`--algorithm` 取值不在 `sha256`、`sha1`、`md5` 枚举内时同样由 argparse 报错并以退出码 2 结束；文件不存在、不是普通文件或不可读时输出错误信息，并以退出码 1 结束；`text` 子命令传入空字符串时输出空串摘要，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`hashlib`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求；摘要用于完整性核对，不作为密码存储方案。

## UUID 生成命令行工具

- 文件：`uuid_generator.py`
- 生成普通 UUID：`python3 tools/uuid_generator.py --count 3`
- 大写并去掉连字符：`python3 tools/uuid_generator.py --count 2 --uppercase --no-hyphens`
- 边界说明：默认输出小写带连字符的 UUID v4；`--uppercase` 转为大写，`--no-hyphens` 移除连字符输出 32 位十六进制字符串；`--count` 缺省为 `1`，为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；取值范围为 1 到 100，超出范围时输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`sys` 和 `uuid`；只读本地输入，随机标识在本地生成，不发起网络请求。

## 词频统计命令行工具

- 文件：`word_frequency.py`
- 统计直接输入文本：`python3 tools/word_frequency.py "apple banana apple orange banana apple" --top 3`
- 统计本地文件：`python3 tools/word_frequency.py --file tools/README.md --min-length 4`
- 选项：`--top` 控制展示数量（缺省 `10`），`--min-length` 过滤短片段长度（缺省 `1`），`--keep-case` 保留大小写，`--sort` 选择排序方式（缺省按词频 `count`，`alpha` 按名称排序）。
- 片段定义：统计片段为连续的字母、数字或汉字序列；下划线与其他非字词字符作为分隔符，不并入片段；未开启 `--keep-case` 时片段先转小写再计数。
- 边界说明：未提供位置参数文本也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，命令行文本被忽略；文件不存在或不可读时同样报错退出；`--top`、`--min-length` 为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；`--sort` 取值不在 `count`、`alpha` 枚举内时同样由 argparse 报错并以退出码 2 结束；`--top` 须大于 0，`--min-length` 不能小于 0，取值越界时输出错误信息并以退出码 1 结束；过滤后没有符合长度条件的片段时输出“没有符合条件的文本片段。”，不以非零退出码结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`collections`（Counter）、`pathlib`、`re` 和 `sys`；只读本地输入，不发起网络请求。

## Base64 编解码命令行工具

- 文件：`base64_codec.py`
- 编码文本：`python3 tools/base64_codec.py encode "Hello doubao"`
- 解码文本：`python3 tools/base64_codec.py decode SGVsbG8gZG91YmFv`
- 文件输入：`python3 tools/base64_codec.py encode --file tools/README.md`；解码文件先把编码输出保存为本地 Base64 文本文件，再运行 `python3 tools/base64_codec.py decode --file <本地 Base64 文件>`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供位置参数文本也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 原始字节为准，命令行文本被忽略；文件不存在或不可读时同样报错退出；解码按标准字母表与末尾 `=` 填充严格校验，输入中的空格、换行等空白字符会被拒绝；输入不是标准 Base64，或解码结果不是合法 UTF-8 文本时同样输出错误，并以退出码 1 结束；空字符串输入编码与解码结果均为空，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`base64`、`binascii`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 颜色转换命令行工具

- 文件：`color_converter.py`
- HEX 转 RGB/HSL：`python3 tools/color_converter.py hex "#7c3aed"`
- RGB 转 HEX/HSL：`python3 tools/color_converter.py rgb --r 124 --g 58 --b 237`
- HSL 转 RGB/HEX：`python3 tools/color_converter.py hsl --h 261 --s 70 --l 58`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；`rgb` 子命令的 `--r`、`--g`、`--b` 与 `hsl` 子命令的 `--h`、`--s`、`--l` 为必需选项，缺失时同样以退出码 2 结束；RGB 通道须在 0–255、HSL 的 H 须在 0–360、S 与 L 须在 0–100；HEX 须为六位 `#RRGGBB` 或 `RRGGBB`；RGB/HSL 通道为 `type=float`，非数字或非浮点值由 argparse 类型校验报错并以退出码 2 结束；通道越界、HEX 格式非法等运行时错误由脚本输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`colorsys`、`re`、`sys` 和 `typing`（Sequence）；只读本地输入，校验颜色通道范围，不发起网络请求。

## 文本大小写转换命令行工具

- 文件：`text_case.py`
- 转大写：`python3 tools/text_case.py upper --text "Hello Doubao"`
- 转小写：`python3 tools/text_case.py lower --text "Hello Doubao"`
- 标题格式：`python3 tools/text_case.py title --text "hello doubao"`
- 句首大写：`python3 tools/text_case.py capitalize --text "HELLO doubao"`
- 大小写互换：`python3 tools/text_case.py swap --text "Hello Doubao"`
- 文件输入：`python3 tools/text_case.py upper --file tools/README.md`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；空字符串输入转换结果为空，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 大小写转换命令行工具（子命令形式）

- 文件：`text_case_convert.py`
- 转大写：`python3 tools/text_case_convert.py upper --text "Hello Doubao"`
- 转小写：`python3 tools/text_case_convert.py lower --text "Hello Doubao"`
- 标题格式：`python3 tools/text_case_convert.py title --text "hello doubao"`
- 句首大写：`python3 tools/text_case_convert.py capitalize --text "HELLO doubao"`
- 大小写互换：`python3 tools/text_case_convert.py swap --text "Hello Doubao"`
- 文件输入：`python3 tools/text_case_convert.py upper --file tools/README.md`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；空字符串输入转换结果为空，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本反转命令行工具

- 文件：`text_reverse.py`
- 反转字符顺序：`python3 tools/text_reverse.py characters --text "abc"`
- 反转行顺序：`python3 tools/text_reverse.py lines --file tools/README.md`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；空字符串输入反转结果为空，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本重复命令行工具

- 文件：`text_repeat.py`
- 重复整段文本：`python3 tools/text_repeat.py text --text "ab" --count 3`
- 逐行重复：`python3 tools/text_repeat.py lines --file tools/README.md --count 2`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；必需选项 `--count` 缺失时同样以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；`--count` 为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；重复次数须大于 0，取值越界时输出错误信息并以退出码 1 结束；空字符串输入重复结果为空（仅含换行），退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## JSON 格式化命令行工具

- 文件：`json_formatter.py`
- 格式化输出：`python3 tools/json_formatter.py format --text '{"b":2,"a":1}' --sort-keys`
- 压缩单行：`python3 tools/json_formatter.py minify --text '{"b":2,"a":1}' --sort-keys`
- 校验合法性：`python3 tools/json_formatter.py validate --text '{"a":1}'`
- 文件输入：`python3 tools/json_formatter.py format --file tools/sample.json`；`--indent` 仅挂在 `format` 子命令上，`minify` 与 `validate` 不接受该选项；`--indent` 选择缩进空格数，取值 `0`、`2` 或 `4`，默认 `2`；非整数或取值不在枚举内，均由 argparse 报错并以退出码 2 结束。
- 选项：`--sort-keys` 开启后按对象键名排序输出，`format` 与 `minify` 子命令均支持；`validate` 仅校验合法性，不输出排序后的 JSON。
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错；JSON 文本存在语法解析错误时同样输出错误，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`json`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行去重命令行工具

- 文件：`line_dedupe.py`
- 去重直接输入文本：`python3 tools/line_dedupe.py --text "apple\nbanana\napple" --trim`
- 去重本地文件：`python3 tools/line_dedupe.py --file tools/README.md --ignore-case`
- 选项：`--ignore-case` 比较时忽略大小写（按 Unicode casefold 规范化后比较，覆盖非 ASCII 字符的大小写折叠，缺省关闭），`--trim` 去除行首尾空白（缺省关闭），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；输入为空字符串或仅含空行且未开启 `--keep-empty` 时不输出任何内容，退出码仍为 0；开启 `--keep-empty` 时空行保留并正常输出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## Unix 时间戳转换命令行工具

- 文件：`timestamp_converter.py`
- 时间戳转日期时间：`python3 tools/timestamp_converter.py from-time 1796917404`
- 日期时间转时间戳：`python3 tools/timestamp_converter.py to-time 2026-12-11 --utc`
- 毫秒时间戳：`python3 tools/timestamp_converter.py from-time 1796917404000 --unit milliseconds`；`--unit` 缺省为秒 `seconds`。
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；`--unit` 取值不在 `seconds`、`milliseconds` 枚举内时同样由 argparse 报错并以退出码 2 结束；时间戳须为可解析的数字，非数字由 argparse 类型校验报错并以退出码 2 结束；超出 `datetime` 可表示范围时输出错误信息并以退出码 1 结束；日期须为 `YYYY-MM-DD` 或 ISO 日期时间格式，格式错误同样由 argparse 报错并以退出码 2 结束；不带时区的时间按系统本地时区解析，`--utc` 时按 UTC 解析；日期时间转时间戳返回整数秒，小数秒向零取整。
- 依赖说明：仅使用 Python 标准库 `argparse`、`sys` 和 `datetime`（datetime、timezone）；只读本地输入，本地时区由系统提供，不发起网络请求。

## URL 百分号编解码命令行工具

- 文件：`url_codec.py`
- 编码文本：`python3 tools/url_codec.py encode "中文 空格"`
- 解码文本：`python3 tools/url_codec.py decode "%E4%B8%AD%E6%96%87%20%20%E7%A9%BA%E6%A0%BC"`
- 文件输入：`python3 tools/url_codec.py encode --file tools/README.md --safe /`；`--safe` 缺省为空字符串，仅保留默认不转义字符。
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供位置参数文本也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，命令行文本被忽略；文件不存在或不可读时同样报错退出；解码时无法解析的百分号序列原样保留，坏 UTF-8 字节使用替换字符，加号 `+` 保持原样、不转换为空格；空字符串输入编码与解码结果均为空，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib`、`sys` 和 `urllib.parse`（quote、unquote）；只读本地输入，不发起网络请求。

## HTML 实体转义命令行工具

- 文件：`html_escape.py`
- 转义文本：`python3 tools/html_escape.py escape --text "<a>&"`
- 还原实体：`python3 tools/html_escape.py unescape --text "&lt;a&gt;&amp;"`
- 文件输入：`python3 tools/html_escape.py escape --file tools/README.md`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；空字符串输入转义与还原结果均为空，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`html`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行排序命令行工具

- 文件：`line_sort.py`
- 普通排序：`python3 tools/line_sort.py --text "banana\napple\ncherry" --ignore-case`
- 数值排序：`python3 tools/line_sort.py --text "10\n2\n1" --numeric`
- 去重逆序：`python3 tools/line_sort.py --file tools/README.md --unique --reverse`
- 选项：`--reverse` 逆序（缺省关闭），`--ignore-case` 忽略大小写（按 Unicode casefold 规范化后比较，缺省关闭），`--numeric` 按数值排序（缺省关闭），`--unique` 排序前去重（缺省关闭），`--trim` 去除首尾空白（缺省关闭），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；`--numeric` 数值排序时，可解析为数值的行排在非数值行之前，数值之间按精确十进制比较，其余行按文本比较；输入为空字符串或仅含空行且未开启 `--keep-empty` 时不输出任何内容，退出码仍为 0；开启 `--keep-empty` 时空行保留并正常输出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`decimal`（Decimal、InvalidOperation）、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行换行命令行工具

- 文件：`line_wrap.py`
- 按宽度换行：`python3 tools/line_wrap.py --text "long text here" --width 30`
- 缩进输出：`python3 tools/line_wrap.py --text "long text here" --width 30 --indent "  "`
- 文件输入：`python3 tools/line_wrap.py --file tools/README.md --width 80`
- 选项：`--width` 每行最大字符宽度（缺省 `80`），`--indent` 每行开头缩进文本（缺省为空串），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；`--width` 为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；`--indent` 为普通字符串参数，不做整数类型校验；`--width` 换行宽度须大于 0，`--indent` 缩进长度不能达到或超过行宽，越界时输出错误信息并以退出码 1 结束；长度超过行宽的单个单词无法在空格处断开时，按字符拆分为多行；输入为空字符串或仅含空行时换行输出为空、退出码仍为 0（即使开启 `--keep-empty`，空行也不产生换行内容）。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行编号命令行工具

- 文件：`line_number.py`
- 编号直接输入文本：`python3 tools/line_number.py --text "banana\napple\ncherry"`
- 指定起始编号：`python3 tools/line_number.py --file tools/README.md --start 10`
- 跳过空行：`python3 tools/line_number.py --file tools/README.md --skip-empty`
- 选项：`--start` 起始编号（缺省 `1`）；`--width` 指定编号列宽度（缺省 `0`，按编号位数自动适配）；`--skip-empty` 跳过空行（缺省关闭，默认保留并编号空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；`--start`、`--width` 为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；`--start` 起始编号须大于或等于 1，`--width` 编号列宽度不能小于 0，越界时输出错误信息并以退出码 1 结束；输入为空字符串或仅含空行时不输出任何编号行、退出码仍为 0（开启 `--skip-empty` 且全部行为空行时同样无输出）。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本字面量替换命令行工具

- 文件：`text_replace.py`
- 替换直接输入文本：`python3 tools/text_replace.py --text "apple apple" --find apple --replace banana`
- 替换本地文件：`python3 tools/text_replace.py --file tools/README.md --find old --replace new --ignore-case`
- 选项：`--find` 指定需要查找的字面量文本（必需），`--replace` 指定替换文本（缺省为空字符串，即删除匹配片段），`--ignore-case` 忽略大小写，`--max` 限制最大替换次数（缺省 `0`，表示替换全部匹配）；查找内容与替换文本均按字面量处理，特殊字符以及替换文本中的 `$` 不会作为正则语法或反向引用解析。
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错；`--find` 查找内容不能为空；`--max` 为整数类型校验，非整数由 argparse 报错并以退出码 2 结束；`--max` 不能小于 0（0 表示替换全部匹配），取值越界或查找内容为空时以退出码 1 结束；空字符串输入替换结果为空，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`re`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行过滤命令行工具

- 文件：`line_filter.py`
- 保留包含指定字面量的行：`python3 tools/line_filter.py --file tools/README.md --find choice_picker`
- 反向排除不匹配的行：`python3 tools/line_filter.py --file tools/README.md --find choice_picker --invert`
- 前缀匹配：`python3 tools/line_filter.py --file tools/README.md --find "##" --starts-with`；后缀匹配使用 `--ends-with`。
- 选项：`--find` 指定需要匹配的字面量文本（必需），`--ignore-case`（按 Unicode casefold 规范化后比较，缺省关闭）、`--trim`（缺省关闭）、`--invert` 反向排除匹配行（缺省关闭）、`--keep-empty` 保留空行（缺省关闭，默认跳过空行）；查找内容按字面量处理。`--starts-with` 与 `--ends-with` 为互斥匹配模式，同时指定时由 argparse 报错并以退出码 2 结束；两者均不指定时按包含匹配。
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；输入为空字符串或仅含空行且未开启 `--keep-empty` 时不输出任何内容，退出码仍为 0；开启 `--keep-empty` 时空行保留并正常输出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本空白规范化命令行工具

- 文件：`text_normalize.py`
- 去除行首尾空白：`python3 tools/text_normalize.py --text "  apple  " --trim`
- 压缩连续空白：`python3 tools/text_normalize.py --text "apple   banana" --trim --collapse-spaces`
- 文件输入：`python3 tools/text_normalize.py --file tools/README.md --trim --keep-empty`
- 选项：`--trim` 去除行首尾空白（缺省关闭），`--collapse-spaces` 将连续空白压缩为单个空格（缺省关闭），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；输入为空字符串或仅含空行且未开启 `--keep-empty` 时不输出任何内容，退出码仍为 0；开启 `--keep-empty` 时空行保留并正常输出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`re`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 表格列提取命令行工具

- 文件：`table_columns.py`
- 按表头提取列：`python3 tools/table_columns.py --file tools/sample.csv --header --columns name,city`
- 按列号提取列：`python3 tools/table_columns.py --file tools/sample.csv --columns 1,3 --tsv`
- 管道分隔输入：`python3 tools/table_columns.py --text "name|age\nAlice|30" --delimiter pipe --header --columns name`
- 选项：`--columns` 要提取的列（必需；表头模式填写列名，否则填写从 1 开始的列号，逗号分隔），`--header` 将首行作为表头，`--delimiter` 选择逗号 `comma`、制表符 `tab` 或管道 `pipe`（默认逗号），`--tsv` 输出制表符分隔（缺省关闭，默认沿用输入分隔符），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错；`--delimiter` 取值不在允许枚举内时由 argparse 报错并以退出码 2 结束；`--columns` 至少提供一个列名或列号，表头模式下列名须存在于表头，非表头模式下列号须为从 1 开始的正整数，输入表格为空时输出错误信息，并以退出码 1 结束；`--keep-empty` 缺省关闭时仅排除空行（无单元格的行），一行各单元格均为空时仍保留；选中列在某行缺失对应单元格时，输出为空字符串，行内多余的尾随单元格不进入选中列。
- 依赖说明：仅使用 Python 标准库 `argparse`、`csv`、`io`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 表格行筛选命令行工具

- 文件：`table_row_filter.py`
- 按表头筛选行：`python3 tools/table_row_filter.py --file tools/sample.csv --header --column age --operator gte --value 25`
- 按表头筛选管道分隔文本：`python3 tools/table_row_filter.py --text "name|age\nAlice|30\nBob|22" --delimiter pipe --header --column name --operator contains --value ob`
- 选项：`--column` 指定待比较列（必需；表头模式填写列名，否则填写从 1 开始的列号），`--operator` 指定比较运算符（必需），`--value` 指定比较目标值（必需），`--header` 将首行作为表头，`--delimiter` 选择逗号 `comma`、制表符 `tab` 或管道 `pipe`（默认逗号），`--ignore-case` 忽略大小写（缺省关闭），`--invert` 反向排除满足条件的行（缺省关闭），`--keep-empty` 保留空行（缺省关闭，默认跳过空行）；文本比较使用 `equals`、`contains`、`starts-with`、`ends-with`，数值比较使用 `gt`、`gte`、`lt`、`lte`。
- 边界说明：缺少必需选项或位置参数由 argparse 报错并以退出码 2 结束；未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；`--operator`、`--delimiter` 取值不在允许枚举内时由 argparse 报错并以退出码 2 结束；表头模式下列名须存在于表头，非表头模式下列号须为从 1 开始的正整数；`--keep-empty` 缺省关闭时仅排除空行（无单元格的行），一行各单元格均为空时仍保留；数值比较单元格无法解析为十进制数、输入表格为空时输出错误，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`csv`、`io`、`decimal`（Decimal、InvalidOperation）、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 数值汇总命令行工具

- 文件：`number_stats.py`
- 统计逗号分隔数值：`python3 tools/number_stats.py --text "1,2,3,4,5"`
- 分号分隔并输出 JSON：`python3 tools/number_stats.py --text "10;20;30" --delimiter semicolon --json`
- 文件输入：`python3 tools/number_stats.py --file tools/sample.csv --skip-invalid`
- 统计内容：数量、总和、平均值、中位数、最小值和最大值。
- 选项：`--delimiter` 选择逗号 `comma`、换行 `newline`、空白 `space`、分号 `semicolon` 或制表符 `tab`（默认逗号）；`space` 按任意连续空白（空格、制表符、换行等）切分，连续空白只计为一个分隔符；`--skip-invalid` 跳过无法解析的非数值内容；`--json` 输出 JSON 统计结果。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错；`--delimiter` 取值不在允许枚举内时由 argparse 报错并以退出码 2 结束；数值条目先去除首尾空白，末尾百分号（`%`）去除后再解析为 Decimal；未开启 `--skip-invalid` 时，存在无法解析的非数值条目会报错退出；开启 `--skip-invalid` 后无效条目被跳过、不计入统计，输入为空或无法解析出任何数值时输出错误并以退出码 1 结束；可解析数值先按精确十进制升序排序，中位数在数值个数为奇数时取中间项、为偶数时取中间两项的平均值；总和、中位数、最小值与最大值按 Decimal 精确计算，平均值除法按 Decimal 默认 28 位有效数字精度保留；输出数值去除小数末尾多余的零，负零显示为 `0`。
- 依赖说明：仅使用 Python 标准库 `argparse`、`json`、`sys`、`decimal`（Decimal、InvalidOperation）和 `pathlib`；只读本地输入，不发起网络请求。

## Unicode 字符信息命令行工具

- 文件：`char_inspector.py`
- 查看直接输入文本的字符编码：`python3 tools/char_inspector.py --text "A 你"`
- 文件输入：`python3 tools/char_inspector.py --file tools/README.md`
- 组合字符示例：`python3 tools/char_inspector.py --text "e\u0301"`；输出会分别列出基础字符与组合重音符号的码位。
- 输出内容：字符表示、Unicode 码位（U+ 十六进制与十进制）和字符名称；未命名控制字符或私有字符显示为 `<未命名字符>`。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；空字符串输入不输出任何字符行，退出码仍为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`unicodedata`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行合并命令行工具

- 文件：`text_join.py`
- 逗号合并多行文本：`python3 tools/text_join.py --text "apple\nbanana\ncherry"`
- 管道分隔合并：`python3 tools/text_join.py --text "apple\nbanana" --separator-name pipe --trim`
- 文件输入：`python3 tools/text_join.py --file tools/README.md --literal-separator " | "`
- 选项：`--separator-name` 选择逗号 `comma`、空格 `space`、管道 `pipe`、制表符 `tab`、换行 `newline` 或分号 `semicolon`（默认逗号）；`--literal-separator` 指定字面量分隔符并覆盖命名分隔符；`--trim` 合并前去除行首尾空白（缺省关闭）；`--keep-empty` 保留空行（缺省关闭，默认跳过空行）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；`--separator-name` 取值不在允许枚举内时由 argparse 报错并以退出码 2 结束；输入为空字符串或仅含空行且未开启 `--keep-empty` 时合并结果为空字符串，退出码仍为 0；开启 `--keep-empty` 时空行保留并正常输出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本拆分命令行工具

- 文件：`text_split.py`
- 逗号拆分直接输入文本：`python3 tools/text_split.py --text "apple,banana,cherry"`
- 管道拆分并输出 JSON：`python3 tools/text_split.py --text "apple|banana" --separator-name pipe --json`
- 文件输入：`python3 tools/text_split.py --file tools/README.md --literal-separator " | " --trim`
- 选项：`--separator-name` 选择逗号 `comma`、空格 `space`、管道 `pipe`、制表符 `tab`、换行 `newline` 或分号 `semicolon`（默认逗号）；`--literal-separator` 指定字面量分隔符并覆盖命名分隔符；`--trim` 拆分后去除条目首尾空白（缺省关闭）；`--keep-empty` 保留空条目（缺省关闭，默认跳过空条目）；`--json` 输出 JSON 数组（缺省关闭）。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；`--separator-name` 取值不在允许枚举内时由 argparse 报错并以退出码 2 结束；输入为空字符串或仅含空条目且未开启 `--keep-empty` 时拆分结果为空、不输出任何条目，退出码仍为 0；开启 `--keep-empty` 时空条目保留并正常输出。
- 依赖说明：仅使用 Python 标准库 `argparse`、`json`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。

## 文本行统计命令行工具

- 文件：`text_count.py`
- 统计直接输入文本：`python3 tools/text_count.py --text $'apple\n\nbanana'`
- 空白感知空行统计：`python3 tools/text_count.py --text $'apple\n   \nbanana' --trim`
- 文件输入：`python3 tools/text_count.py --file tools/README.md --trim`
- 选项：`--trim` 判断空行前去除行首尾空白；统计输出仅含三行键值，不回显去除首尾空白后的文本行。
- 输出内容：三行 `total=`、`non_empty=`、`empty=` 键值，分别对应总行数、非空行数与空行数。
- 边界说明：未提供 `--text` 也未提供 `--file` 时输出错误信息并以退出码 1 结束；同时提供两者时以 `--file` 内容为准，`--text` 被忽略；文件不存在或不可读时同样报错退出；无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束；空字符串输入仍输出 `total=`、`non_empty=`、`empty=` 三项零值统计，退出码为 0。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，文件不存在或不可读时以退出码 1 报错，不发起网络请求。

## 路线勾选示例（Web 页面）

- 文件：Web 目录下的 checklist 页面与其共享脚本 app.js；页面按钮的 aria-pressed 状态由脚本读取，切换完成样式并更新“已完成 N / 总数”计数。
- 运行方式：用浏览器直接打开 Web 目录下的勾选示例页面，无需安装依赖、无需构建；勾选状态仅保存在当前页面会话，刷新后恢复初始状态。
- 说明：该页面与 tools 目录下命令行工具相互独立，共享脚本不发起网络请求，也不读写本地持久存储；页面入口在 Web 首页。

## 示例输入数据

- 文件：`sample.csv` 与 `sample.json`；`sample.csv` 为三行姓名、年龄、城市逗号分隔数据，供表格列提取、表格行筛选、数值汇总与随机选择工具作为本地文件输入示例；`sample.json` 为一个含 `name`、`offline` 与 `features` 数组的 JSON 对象，供 JSON 格式化工具作为本地文件输入示例。
- 说明：两份文件均为纯文本示例数据，不参与工具计算；对应命令行也可改用 `--text` 直接输入等价内容。
