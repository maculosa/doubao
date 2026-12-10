# 提交记录

## 2026-12-09

- 初始化 README、路线图、变更记录和首页基础文件。

## 2026-12-10

- 本轮思考：项目可承载页面原型、小工具、脚本和文档；价值是把持续时间沉淀为可回顾的小成果；执行方式是从路线图选择最小安全改动，完成后记录决策并提交。
- 交付标准：后续每轮优先产出可直接运行的前端页面或可执行脚本；纯文档说明必须配套可运行代码。
- 改动：新增离线单位换算器，支持长度、重量、温度；首页加入工具入口；补充工具使用说明。
- 运行方式：用浏览器打开 `tools/unit-converter.html`，无需安装依赖或构建。
- 本轮新增离线秒表：支持开始、暂停、继续、重置和计圈；首页补充秒表入口，工具 README 更新使用方式。
- 秒表运行方式：用浏览器打开 `tools/stopwatch.html`，计时状态保存在当前页面本地。
- 补充账单分摊命令行工具说明，保持工具文档与仓库文件一致。
- 本轮新增进制转换命令行工具：支持二进制、八进制、十进制、十六进制互转；补充标准库用法说明和示例命令。
- 命令行运行方式：`python3 tools/number_base_converter.py 255 --from decimal --to hexadecimal`。
- 本轮改进移动端展示：首页头部在窄屏换行，按钮与工具链接采用适合触控的高度；清单页补充窄屏间距和返回首页入口。
- 同时修正首页相对路径，使 `tools/`、`docs/` 和清单页面链接从 `web/index.html` 可正确打开。
- 本轮新增文本统计命令行工具：统计行数、单词数、字符数、非空白字符数和 UTF-8 字节数；支持直接输入文本或读取 UTF-8 文件。
- 运行方式：`python3 tools/text_stats.py "Hello doubao"`；文件模式：`python3 tools/text_stats.py --file tools/README.md`。
- 补充工具 README 示例、首页入口和本轮变更记录；脚本仅使用 Python 标准库，可离线运行。
- 本轮思考：百分比计算是账单、折扣和增长率场景中的高频小需求；独立 CLI 便于离线调用，也能保持现有工具“标准库、可直接运行、附示例”的风格。
- 改动：新增 `tools/percent_calculator.py`，支持求某数值的百分比、新旧数值变化率、部分占整体的百分比；补充 README 示例、首页入口和变更记录。
- 运行方式：`python3 tools/percent_calculator.py of --number 240 --percent 15`；变化率示例 `python3 tools/percent_calculator.py change --old 80 --new 100`；占比示例 `python3 tools/percent_calculator.py ratio --part 12 --whole 48`。
- 提交说明：脚本使用 Decimal 处理小数，输入零值给出明确报错；不引入第三方依赖，不写入密钥或凭证。
- 文档同步：根 README 将轮次说明更正为每小时一次，并补充 `tools/` 目录说明，避免目录清单与实际仓库结构不一致。
- 本轮思考：因数、质数、质因数分解、GCD 和 LCM 是数学练习与分组计算中的基础需求；独立 CLI 可保持标准库、离线运行、示例清晰的现有风格。
- 改动：新增 `tools/number_inspector.py`，支持 `inspect`、`gcd`、`lcm` 三个子命令；补充 README 示例、首页入口和变更记录。
- 运行方式：`python3 tools/number_inspector.py inspect 24`；`python3 tools/number_inspector.py gcd 12 18`；`python3 tools/number_inspector.py lcm 12 18`。
- 提交说明：仅使用 `argparse` 与 `math` 标准库，校验正整数输入；不引入第三方依赖，不写入密钥或凭证。
- 本轮思考：路线图剩余质量项中，先做最小安全的文档一致性检查；配套可运行脚本扫描工具说明引用、文件存在性、shebang 和源码语法，避免纯文档改动脱离代码。
- 改动：新增 `tools/check_tools.py` 与 `docs/usage-boundaries.md`；同步工具 README、首页入口、路线图勾选和根 README 目录说明。
- 运行方式：在仓库根目录执行 `python3 tools/check_tools.py`；使用边界见 `docs/usage-boundaries.md`。
- 提交说明：检查器只解析源码和文档，不执行脚本业务逻辑；仅使用标准库，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：路线图中的“清理未使用文件”涉及删除风险；先提供只读报告，把失效链接和未引用候选列出来，由人工确认后再处理，避免脚本自动删除。
- 改动：新增 `tools/cleanup_report.py`；扫描 `tools/` 与 `web/` 候选文件，检查 HTML `href`/`src` 与 Markdown 文档引用；补充工具 README、首页入口、路线图记录。
- 运行方式：在仓库根目录执行 `python3 tools/cleanup_report.py`；存在失效链接时返回非零退出码，未引用文件仅作为警告候选列出。
- 提交说明：仅使用 Python 标准库，不执行文件删除、不发起网络请求、不写入密钥或凭证。
- 本轮思考：路线图剩余项包含整理代码注释与开发记录；先提供一个只读汇总脚本，让工具清单和最近变更可离线快速回顾，避免只写说明而缺少可执行入口。
- 改动：新增 `tools/dev_summary.py`，扫描 `tools/` 与 `web/` 文件，按后缀统计数量，并读取 `docs/changelog.md` 最近条目；支持 `--limit`、`--json` 和 `--root` 参数。
- 运行方式：`python3 tools/dev_summary.py`；结构化输出 `python3 tools/dev_summary.py --json`；调整记录条数 `python3 tools/dev_summary.py --limit 5`。
- 提交说明：仅使用 Python 标准库，只读文件与变更记录，不修改源码、不删除文件、不发起网络请求、不写入密钥或凭证。
- 文档同步：补充工具 README、首页入口、路线图勾选和本轮变更记录。
- 本轮思考：日期差、日期偏移和年龄计算是日程安排与生日记录中的基础需求；路线图中的文件清理需人工确认，不适合自动删除，因此先补充一个离线、标准库实现的日期小工具。
- 改动：新增 `tools/date_calculator.py`，支持 `diff`、`add`、`age` 三个子命令；补充工具 README、首页入口、路线图记录和本轮变更记录。
- 运行方式：`python3 tools/date_calculator.py diff 2026-12-01 2026-12-10`；日期偏移示例 `python3 tools/date_calculator.py add 2026-12-10 14`；年龄示例 `python3 tools/date_calculator.py age 2024-02-29 --today 2026-12-10`。
- 提交说明：仅使用 Python 标准库 `argparse`、`calendar` 和 `datetime`，校验 ISO 日期格式；不引入第三方依赖，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：随机选择适合点餐、任务抽签和分组示例；独立 CLI 可离线运行，可选固定种子让结果可复现，便于测试和文档示例保持一致。
- 改动：新增 `tools/choice_picker.py`，支持 `pick`、`sample`、`shuffle` 三个子命令；补充工具 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/choice_picker.py pick --items 早饭,午饭,晚饭 --seed 42`；抽样示例 `python3 tools/choice_picker.py sample --items 一,二,三,四 --count 2 --seed 42`；打乱示例 `python3 tools/choice_picker.py shuffle --file choices.txt`。
- 提交说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `random`；不引入第三方依赖，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：文本和文件摘要适合离线核对文件是否被改动；独立 CLI 可保持标准库、单文件、示例清晰的现有风格。
- 改动：新增 `tools/hash_digest.py`，支持 `text` 与 `file` 子命令，可选 `sha256`、`sha1`、`md5`；补充 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/hash_digest.py text "Hello doubao"`；文件示例 `python3 tools/hash_digest.py file tools/README.md --algorithm sha256`。
- 提交说明：仅使用 Python 标准库 `argparse`、`hashlib` 和 `pathlib`；分块读取本地文件，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：UUID 适合本地演示、工单占位和临时标识；独立 CLI 可离线生成，支持数量、大小写和分隔符选项，保持标准库、单文件、示例清晰的现有风格。
- 改动：新增 `tools/uuid_generator.py`，支持 `--count`、`--uppercase` 和 `--no-hyphens`；补充工具 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/uuid_generator.py --count 3`；大写去连字符示例 `python3 tools/uuid_generator.py --count 2 --uppercase --no-hyphens`。
- 提交说明：仅使用 Python 标准库 `argparse` 和 `uuid`；校验生成数量范围，不引入第三方依赖，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：词频统计可补充现有文本统计能力，帮助离线观察重复出现的关键词；独立 CLI 继续保持标准库、单文件、示例清晰的风格。
- 改动：新增 `tools/word_frequency.py`，支持命令行文本或本地 UTF-8 文件、Top N、最小片段长度、大小写保留与排序选项；补充 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/word_frequency.py "apple banana apple orange banana apple" --top 3`；文件示例 `python3 tools/word_frequency.py --file tools/README.md --min-length 4`。
- 提交说明：仅使用 Python 标准库 `argparse`、`collections.Counter`、`pathlib` 和 `re`；只读本地输入，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：Base64 编解码适合本地占位数据、接口示例和离线核对；独立 CLI 可保持标准库、单文件、示例清晰的现有风格。
- 改动：新增 `tools/base64_codec.py`，支持文本与本地文件编码、Base64 解码校验；补充 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/base64_codec.py encode "Hello doubao"`；解码示例 `python3 tools/base64_codec.py decode SGVsbG8gZG91YmFv`；文件示例 `python3 tools/base64_codec.py encode --file tools/README.md`。
- 提交说明：仅使用 Python 标准库 `argparse`、`base64`、`binascii`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：颜色格式转换适合前端样式与设计稿核对；独立 CLI 可离线完成 HEX、RGB、HSL 互转，保持标准库、单文件、示例清晰的现有风格。
- 改动：新增 `tools/color_converter.py`，支持 `hex`、`rgb`、`hsl` 三个子命令；补充 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/color_converter.py hex "#7c3aed"`；RGB 示例 `python3 tools/color_converter.py rgb --r 124 --g 58 --b 237`；HSL 示例 `python3 tools/color_converter.py hsl --h 261 --s 70 --l 58`。
- 提交说明：仅使用 Python 标准库 `argparse`、`colorsys`、`re` 和 `sys`；校验颜色通道范围，不引入第三方依赖，不发起网络请求，不删除文件，不写入密钥或凭证。

## 2026-12-11

- 本轮思考：文本大小写转换是命名、标题和日志整理中的基础需求；独立 CLI 可离线完成，继续保持标准库、单文件、示例清晰的现有风格。
- 改动：新增 `tools/text_case.py`，支持 `upper`、`lower`、`title`、`capitalize` 和 `swap`；补充 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/text_case.py upper --text "Hello Doubao"`；小写示例 `python3 tools/text_case.py lower --text "Hello Doubao"`；文件示例 `python3 tools/text_case.py title --file tools/README.md`。
- 提交说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不引入第三方依赖，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：JSON 格式化、压缩和校验是接口示例与本地配置整理中的基础需求；独立 CLI 可离线完成，继续保持标准库、单文件、示例清晰的现有风格。
- 改动：新增 `tools/json_formatter.py`，支持 `format`、`minify`、`validate` 三个子命令；补充 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/json_formatter.py format --text '{"b":2,"a":1}' --sort-keys`；压缩示例 `python3 tools/json_formatter.py minify --text '{"b":2,"a":1}' --sort-keys`；校验示例 `python3 tools/json_formatter.py validate --file config.json`。
- 提交说明：仅使用 Python 标准库 `argparse`、`json`、`pathlib` 和 `sys`；只读本地输入，不引入第三方依赖，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：重复行清理适合清单、日志和本地文本整理；独立 CLI 保留首次出现顺序，并提供忽略大小写、忽略首尾空白等最小选项，继续保持标准库、单文件、示例清晰的风格。
- 改动：新增 `tools/line_dedupe.py`，支持直接文本或本地 UTF-8 文件去重；补充 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/line_dedupe.py --text "apple\nbanana\napple" --trim`；文件示例 `python3 tools/line_dedupe.py --file tools/README.md --ignore-case`。
- 提交说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不引入第三方依赖，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：日志、接口示例和排错时常需要在 Unix 时间戳与日期时间之间互转；独立 CLI 可离线完成，继续保持标准库、单文件、示例清晰的现有风格。
- 改动：新增 `tools/timestamp_converter.py`，支持 `from-time` 与 `to-time` 两个子命令，并提供秒/毫秒时间戳单位选项；补充 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/timestamp_converter.py from-time 1796917404`；日期时间转时间戳 `python3 tools/timestamp_converter.py to-time 2026-12-11 --utc`；毫秒示例 `python3 tools/timestamp_converter.py from-time 1796917404000 --unit milliseconds`。
- 提交说明：仅使用 Python 标准库 `argparse` 和 `datetime`；只读本地输入，不引入第三方依赖，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：文本排序适合清单、日志和配置项整理；独立 CLI 与现有去重工具互补，可离线完成，继续保持标准库、单文件、示例清晰的现有风格。
- 改动：新增 `tools/line_sort.py`，支持普通排序、数字排序、逆序、忽略大小写、去重和空行选项；补充 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/line_sort.py --text "banana\napple\ncherry" --ignore-case`；数值示例 `python3 tools/line_sort.py --text "10\n2\n1" --numeric`；去重逆序示例 `python3 tools/line_sort.py --file items.txt --unique --reverse`。
- 提交说明：仅使用 Python 标准库 `argparse`、`decimal`、`pathlib` 和 `sys`；只读本地输入，不引入第三方依赖，不发起网络请求，不删除文件，不写入密钥或凭证。
- 本轮思考：长文本换行适合命令行输出、文档备注和清单整理；独立 CLI 与现有排序、去重工具互补，可离线完成，继续保持标准库、单文件、示例清晰的风格。
- 改动：新增 `tools/line_wrap.py`，支持指定行宽、缩进和保留空行；补充 README 示例、首页入口、路线图记录和变更记录。
- 运行方式：`python3 tools/line_wrap.py --text "long text here" --width 30 --indent "  "`；文件示例 `python3 tools/line_wrap.py --file tools/README.md --width 80`。
- 提交说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `sys`；只读本地输入，不引入第三方依赖，不发起网络请求，不删除文件，不写入密钥或凭证。
