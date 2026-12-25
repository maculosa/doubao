## 2026-12-26 金额解析与参数校验退出码 README 口径细化

- 本轮思考：复核 `tools/amount-splitter.py`、`tools/percent_calculator.py`、`tools/number_inspector.py`、`tools/date_calculator.py` 的参数校验分支并实测退出码后确认，既有 README 把 Decimal 解析失败、非正数等情形笼统归入“非零退出码”或“类型校验退出码 2”，未区分 argparse 类型错误（退出码 2）与运行时错误（退出码 1）。源码中 `percent_calculator.py`、`number_inspector.py`、`date_calculator.py` 的自定义类型校验器抛出 `argparse.ArgumentTypeError`，最终由 argparse 以退出码 2 结束；`amount-splitter.py` 的 `--total`、`--tip` 无法解析为 Decimal 时未经过 parser.error，属于运行时错误、退出码 1；日期偏移超出 `datetime` 范围抛出 `OverflowError`，同样为退出码 1。本轮在不改动脚本业务逻辑、参数与输出文案的前提下细化说明。
- 改动：`tools/README.md` 账单分摊、百分比计算、整数分析、日期计算四个小节边界说明区分 argparse 类型错误退出码 2 与运行时错误退出码 1；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `79883bd1578b7189008b44b00b4c9e3f1d5307a8`。
- 运行方式：`python3 tools/amount-splitter.py --total abc --people 4`（Decimal 解析失败退出码 1）；`python3 tools/number_inspector.py gcd -5 18`（非正数退出码 2）；`python3 tools/date_calculator.py age 2027-01-01`（生日晚于参考日期退出码 1）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 检查与清理脚本退出码 README 口径补齐

- 本轮思考：复核 `tools/check_tools.py` 与 `tools/cleanup_report.py` 的 main 分支后确认，既有 README 只记录检查与报告内容以及 `--root` 参数，未写明退出码；源码中两脚本全部通过时返回退出码 0，存在校验错误或失效本地链接时错误信息输出到标准错误并返回退出码 1；清理报告未被入口文档引用的候选文件仅作为人工复核候选列出，不影响退出码。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐区分。
- 改动：`tools/README.md` 工具一致性检查小节补充检查通过退出码 0、校验失败退出码 1 的边界说明；清理报告小节补充失效链接退出码 1、无失效链接退出码 0 及候选列出不影响退出码；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `dbab00c9834f092e7f78c711c1a83cf3de56b258`。
- 运行方式：`python3 tools/check_tools.py`（全部检查通过退出码 0）；`python3 tools/cleanup_report.py`（无失效链接退出码 0）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 枚举选项非法取值退出码 2 README 口径补齐

- 本轮思考：复核 10 个 argparse `choices=` 参数（`hash_digest.py --algorithm`、`json_formatter.py --indent`、`word_frequency.py --sort`、`timestamp_converter.py --unit`、`number_stats.py --delimiter`、`table_columns.py --delimiter`、`table_row_filter.py --operator` 与 `--delimiter`、`text_join.py --separator-name`、`text_split.py --separator-name`）后实测确认，非法枚举取值均由 argparse 打印 invalid choice 并以退出码 2 结束；既有 README 只记录缺子命令、必需参数、整数类型校验失败退出码 2 与运行时越界退出码 1，未覆盖枚举取值校验分支。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐区分。
- 改动：`tools/README.md` 摘要计算、词频统计、JSON 格式化、时间戳转换、数值汇总、表格列提取、表格行筛选、文本行合并、文本拆分九个小节边界说明补充枚举非法值退出码 2；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `4cd1adb32152b4f2a2da7503f2df360d8d80b959`。
- 运行方式：`python3 tools/hash_digest.py file tools/README.md --algorithm sha512`（非法枚举退出码 2）；`python3 tools/word_frequency.py "a b" --sort size`（非法枚举退出码 2）；`python3 tools/number_stats.py --text "1;2" --delimiter colon`（非法枚举退出码 2）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 六个整数选项非整数退出码 2 README 口径补齐

- 本轮思考：复核剩余 `type=int` 参数后实测确认，既有 README 边界说明只记录取值越界退出码 1，未区分非整数输入由 argparse 报错退出码 2。本轮覆盖 `amount-splitter.py` 的 `--people`、`choice_picker.py` 的 `--count` 与 `--seed`、`uuid_generator.py` 的 `--count`、`text_repeat.py` 的 `--count`、`json_formatter.py` 的 `--indent`、`text_replace.py` 的 `--max`；源码中非整数走 argparse 退出码 2，取值越界、空查找内容等运行时错误走退出码 1。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐区分。
- 改动：`tools/README.md` 账单分摊、随机选择、UUID 生成、文本重复、JSON 格式化、字面量替换六个小节边界说明拆分整数类型校验退出码 2 与运行时越界退出码 1；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `5691d21d253da87a053e1456b274eb8a87850539`。
- 运行方式：`python3 tools/amount-splitter.py --total 10 --people abc`（非整数退出码 2）；`python3 tools/choice_picker.py sample --items 一,二 --count abc`（非整数退出码 2）；`python3 tools/uuid_generator.py --count 0`（越界退出码 1）；`python3 tools/text_repeat.py text --text ab --count abc`（非整数退出码 2）；`python3 tools/json_formatter.py format --text '{"a":1}' --indent abc`（非整数退出码 2）；`python3 tools/text_replace.py --text a --find x --max -1`（越界退出码 1）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 词频统计整数选项退出码 2 README 口径补齐

- 本轮思考：复核 `tools/word_frequency.py` 的 argparse 定义与运行时校验分支后发现，既有 README 只记录 `--top`、`--min-length` 取值越界退出码 1，未区分两者为 `type=int`、非整数输入由 argparse 报错退出码 2；源码中 `--top` 小于 1、`--min-length` 小于 0 才进入运行时错误退出码 1。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐区分。
- 改动：`tools/README.md` 词频统计小节边界说明拆分整数类型校验退出码 2 与取值越界退出码 1；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `680a495a2ff76561c2461500bb2829822860a723`。
- 运行方式：`python3 tools/word_frequency.py "a b" --top abc`（非整数退出码 2）；`python3 tools/word_frequency.py "a b" --top 0`（越界退出码 1）；`python3 tools/word_frequency.py "a b" --min-length -1`（越界退出码 1）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 行过滤与表格工具必需选项 README 选项行补齐

- 本轮思考：复核 `tools/line_filter.py`、`tools/table_columns.py`、`tools/table_row_filter.py` 的 argparse `required=True` 参数后发现，既有 README 选项行只列出开关类选项，必需的 `--find`、`--columns`、`--column`、`--operator`、`--value` 仅出现在示例或边界说明中；使用者从选项行无法看出这些参数必填。本轮在不改动脚本业务逻辑、参数与输出文案的前提下，把必需选项补入对应选项行。
- 改动：`tools/README.md` 文本行过滤小节选项行补入 `--find`；表格列提取小节补入 `--columns`；表格行筛选小节补入 `--column`、`--operator`、`--value`；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `433893f8943d959362372d6b47b81eadaa27aba6`。
- 运行方式：`python3 tools/line_filter.py --file tools/sample.csv --find Alice`；`python3 tools/table_columns.py --file tools/sample.csv --header --columns name,age`；`python3 tools/table_row_filter.py --file tools/sample.csv --header --column age --operator gte --value 25`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 换行与编号工具空输入措辞 README 修正

- 本轮思考：复核 `tools/line_wrap.py` 的 `wrap_text`/`wrap_line` 与 `tools/line_number.py` 的 `number_lines` 后发现，既有 README 换行小节把空输入输出误称为“编号行”（换行工具并无编号概念），且两处空输入子句把 `--keep-empty`/`--skip-empty` 作为前提；源码中换行工具即使开启 `--keep-empty`，空行也不产生换行内容，编号工具开启 `--skip-empty` 且全部为空行时同样无输出，两种情形退出码均为 0。本轮在不改动脚本业务逻辑、参数与输出文案的前提下修正措辞。
- 改动：`tools/README.md` 文本行换行小节空输入子句改为“换行输出为空”并去掉 `--keep-empty` 前提；文本行编号小节空输入子句补充 `--skip-empty` 全部为空行时同样无输出；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `aaf619b98c910350786dfb287c5b49f3e52d571e`。
- 运行方式：`python3 tools/line_wrap.py --text "" --width 10`（空输入无换行内容，退出码 0）；`python3 tools/line_number.py --text ""`（空输入无编号行，退出码 0）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 行级与拆分统计工具空输入零输出退出码 0 README 补齐

- 本轮思考：复核 `tools/line_dedupe.py`、`tools/line_sort.py`、`tools/line_filter.py`、`tools/text_normalize.py`、`tools/text_join.py`、`tools/text_split.py`、`tools/text_count.py` 的输入读取与过滤分支后实测确认：空字符串或仅含空行（空条目）输入在未开启 `--keep-empty` 时输出为空、退出码仍为 0；`text_count.py` 空输入仍输出三项零值统计、退出码 0。既有 README 边界说明只记录缺失输入退出码 1，未记录该空输入行为，本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐说明。
- 改动：`tools/README.md` 行去重、行排序、行过滤、空白规范化、行合并、文本拆分、行统计七个小节边界说明补充空输入零输出与退出码 0 口径；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `bde6efe76bd6093aa47d416222836047186a2429`。
- 运行方式：`python3 tools/line_dedupe.py --text ""`（空输入无输出，退出码 0）；`python3 tools/text_split.py --text ""`（空拆分结果，退出码 0）；`python3 tools/text_count.py --text ""`（输出三项零值统计，退出码 0）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 恢复 tools/README.md 全部工具小节文档

- 本轮思考：复核 `docs/roadmap.md` 后确认阶段四唯一待办“清理重复内容与未使用文件”标注为人工确认后执行，自动轮次不做删除或合并；远端 `tools/README.md` 自基线恢复后仅剩 5 个小节，其余 33 个 CLI 工具的命令行说明缺失，与 `tools/` 目录下脚本和 `web/index.html` 入口链接不对应。本轮从本地完整历史副本恢复 README 全部小节，参数、子命令与退出码口径以对应脚本源码为准复核；未改动任何脚本源码、桌面逻辑、测试与页面。
- 改动：`tools/README.md` 补回百分比计算、整数分析、检查与清理脚本、开发记录汇总、日期计算、随机选择、摘要计算、UUID、词频、Base64、颜色转换、大小写转换（两个脚本）、文本反转、文本重复、JSON 格式化、行去重、时间戳、URL 编解码、HTML 转义、行排序、行换行、行编号、字面量替换、行过滤、空白规范化、表格列提取、表格行筛选、数值汇总、字符信息、行合并、拆分与行数统计共 33 个小节及示例数据说明；`docs/changelog.md` 追加本轮记录。
- 运行方式：`python3 tools/choice_picker.py sample --items 一,二,三,四 --count 2 --seed 42`；`python3 tools/text_join.py --text "apple\nbanana" --separator-name pipe --trim`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅恢复命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 恢复 README/changelog 完整正文并修正两个工具子命令口径

- 本轮思考：远端 main 上 `tools/README.md` 与 `docs/changelog.md` 此前被误写为占位正文；本轮先从本地完整副本恢复两份文件的历史正文，再复核 `tools/html_escape.py` 与 `tools/char_inspector.py` 的 argparse 定义：`html_escape.py` 使用 `escape`/`unescape` 子命令，缺少子命令由 argparse 报错退出码 2；`char_inspector.py` 无子命令，README 原“缺少子命令”表述与源码不符，已改为“本工具无子命令”。脚本源码、桌面逻辑、测试与页面均未改动。
- 改动：`tools/README.md` HTML 实体转义小节子命令名称写全，Unicode 字符信息小节边界说明去除子命令表述；`docs/changelog.md` 恢复完整历史条目并追加本轮记录。
- 运行方式：`python3 tools/html_escape.py escape --text "<a>&"`；`python3 tools/char_inspector.py --text "A 你"`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 整数计数与上限选项非整数退出码 2 README 口径补齐

- 本轮思考：复核 `tools/choice_picker.py`、`tools/uuid_generator.py`、`tools/word_frequency.py`、`tools/text_repeat.py`、`tools/text_replace.py` 的 argparse 定义与运行时校验分支后发现，既有 README 把整数选项的越界运行时错误统一记为退出码 1，未区分 `type=int` 类型校验失败时由 argparse 报错退出码 2；源码中 `--count`（choice_picker、uuid_generator、text_repeat）、`--top` 与 `--min-length`（word_frequency）、`--max`（text_replace）均为 `type=int`，非整数输入走 argparse 退出码 2，取值越界或空查找内容等才进入运行时错误退出码 1。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐区分。
- 改动：`tools/README.md` 随机选择、UUID 生成、词频统计、文本重复、字面量替换五个小节边界说明补充整数类型校验退出码 2 与运行时越界退出码 1 的区分；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `e9e44542f8d93d28a7973b44079e261e36c7d11b`。
- 运行方式：`python3 tools/text_repeat.py text --text ab --count abc`（非整数退出码 2）；`python3 tools/uuid_generator.py --count 0`（越界退出码 1）；`python3 tools/text_replace.py --text a --find "" --max -1`（空查找内容或负次数退出码 1）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 行换行 --indent 参数类型口径 README 说明修正

- 本轮思考：复核 `tools/line_wrap.py` 的 argparse 定义与运行时校验分支后发现，既有 README 将 `--width`、`--indent` 一并写作整数类型校验；源码中 `--width` 为 `type=int`，而 `--indent` 是普通字符串参数，不经过整数类型校验，只在缩进长度达到或超过行宽时进入运行时错误分支。本轮在不改动脚本业务逻辑、参数与输出文案的前提下修正该文档表述。
- 改动：`tools/README.md` 文本行换行小节边界说明拆分 `--width` 整数类型校验与 `--indent` 字符串参数口径；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `ed11d598061213a813a287fe8a4c304ab7977fbf`。
- 运行方式：`python3 tools/line_wrap.py --text abc --width abc`（宽度非整数退出码 2）；`python3 tools/line_wrap.py --text abc --width 2 --indent "  "`（缩进长度达到或超过行宽退出码 1）；`--indent` 可接受任意字符串，不做整数类型校验。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 随机选择候选项拆分与合并口径 README 补齐

- 本轮思考：复核 `tools/choice_picker.py` 的 `load_items` 与 `tools/README.md` 后发现，既有说明只记录文件候选项按行读取、空白行忽略，未写明 `--items` 仅按英文逗号拆分、候选项字符串内的换行不按行拆分，也未说明 `--items` 与 `--file` 同时提供时候选项合并及先后顺序；桌面端 `readCandidates` 优先按换行拆分，两侧规则存在差异，README 需区分记录。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐说明。
- 改动：`tools/README.md` 随机选择小节补充候选项拆分规则、CLI 与桌面拆分差异及候选项合并顺序；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `959daa0300276b5c7f778370d18e66a8b5bc0bb3`。
- 运行方式：`python3 tools/choice_picker.py sample --items 一,二,三,四 --count 2 --seed 42`；`--items` 与 `--file` 同时提供时文件候选项在前、命令行候选项在后。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 行编号与换行工具整数校验及空输入输出口径 README 补齐

- 本轮思考：复核 `tools/line_number.py`、`tools/line_wrap.py` 的 argparse 定义与运行时校验分支后发现，既有 README 只记录了越界运行时错误退出码 1，未区分 `--start`、`--width`（换行工具为 `--width`、`--indent`）由 argparse 整数类型校验失败时的退出码 2；同时未说明输入为空或仅含空行且未开启保留空行选项时不输出任何编号/换行内容、退出码仍为 0。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐说明。
- 改动：`tools/README.md` 文本行编号、文本行换行两个小节边界说明补充整数类型校验退出码 2 与空输入零退出码行为；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `efc0a5b190806083fae9493f509dde1261d59832`。
- 运行方式：`python3 tools/line_number.py --start abc`（非整数退出码 2）；`python3 tools/line_wrap.py --width abc`（非整数退出码 2）；`python3 tools/line_number.py --text ""`（空输入无输出，退出码 0）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 text_count --trim 输出口径 README 说明修正

- 本轮思考：复核 `tools/text_count.py` 的 `count_lines` 与 `tools/README.md` 后发现，既有选项说明称 `--trim` 会“输出去除首尾空白后的行”，但源码只返回 `total=`、`non_empty=`、`empty=` 三行统计键值，裁剪后的文本行并不回显；该表述与 CLI 实际输出不符。本轮在不改动脚本业务逻辑、参数与输出文案的前提下修正说明。
- 改动：`tools/README.md` 文本行统计小节选项行改为说明 `--trim` 仅作用于空行判断、统计输出不回显裁剪后的文本行；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `c3022b1b4a1f0d420a41e8d6cf4c51d4774395f6`。
- 运行方式：`python3 tools/text_count.py --text $'apple

banana' --trim`；仅输出 total、non_empty、empty 三行统计键值。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 缺失子命令与必需参数退出码 2 README 补齐

- 本轮思考：复核 18 个 CLI 脚本的 argparse 定义与 `tools/README.md` 边界说明后发现，既有说明对缺少子命令或缺少必需选项、位置参数的情形未记录退出码；实测这些缺失参数场景均由 argparse 报错并以退出码 2 结束，与运行时校验错误的退出码 1 属于不同分支。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐区分。
- 改动：`tools/README.md` 进制转换、整数分析、日期计算、随机选择、Base64、颜色转换、大小写转换（两个脚本）、文本反转、文本重复、JSON 格式化、时间戳转换、URL 编解码、HTML 转义、字面量替换、行过滤、表格列提取、表格行筛选小节补充缺失子命令或必需参数退出码 2 口径；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `dd7e0c0476e0718a128d1b42679d85122d449f83`。
- 运行方式：`python3 tools/number_inspector.py`（缺少子命令退出码 2）；`python3 tools/table_columns.py --text "a"`（缺少 `--columns` 退出码 2）；`python3 tools/choice_picker.py sample --items 一,二`（缺少 `--count` 退出码 2）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 数值汇总空白分隔符与表格空单元格边界 README 补齐

- 本轮思考：复核 `tools/number_stats.py`、`tools/table_columns.py`、`tools/table_row_filter.py` 源码与 `tools/README.md` 后发现，既有 README 对 `space` 分隔符只写“空白”，未说明按任意连续空白（空格、制表符、换行等）切分、连续空白只计为一个分隔符；两个表格工具的 `--keep-empty` 缺省关闭口径只记录“输入表格为空时报错退出码 1”，未说明仅排除无单元格的空行、一行各单元格均为空时仍保留，以及选中列缺失单元格输出空字符串、尾随多余单元格不进入选中列。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐说明。
- 改动：`tools/README.md` 数值汇总、表格列提取、表格行筛选三个小节补充分隔符语义与空单元格保留口径；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `6a28db7ccbd50872e5c516e6907ed8f274eff499`。
- 运行方式：`python3 tools/number_stats.py --text "1  2	3" --delimiter space`（连续空白解析为 3 个数值）；`python3 tools/table_columns.py --text "name,age
Alice,
,Bob" --columns 1,2`（全空单元格行保留、缺失单元格输出空字符串）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 恢复被占位文本覆盖的 tools/README.md 正式内容

- 本轮思考：上一轮写通道受限导致 `tools/README.md` 被写成占位文本（提交 `dac8f90`），本轮先从基线提交 `013c440` 恢复完整 368 行正式内容，核对各小节退出码、输入优先级与缺省值说明与 CLI 源码一致，再通过文件接口分段写回 main。
- 改动：`tools/README.md` 恢复全部命令行工具小节说明；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 恢复提交 `a50a9653d297ef33314b497b67d94fb0993be095`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅恢复命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 汇总、日期、摘要与文本统计工具退出码边界 README 补齐

- 本轮思考：复核 `tools/dev_summary.py`、`tools/date_calculator.py`、`tools/hash_digest.py`、`tools/text_count.py` 的 argparse 校验分支与运行时错误分支后发现，既有 README 对 `--limit` 非整数与小于 1 未区分退出码，日期偏移超出 `datetime` 可表示范围、摘要工具缺少子命令或位置参数的退出码未记录，行数统计依赖行把文件读取失败笼统写作非零退出码。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐退出码区分。
- 改动：`tools/README.md` 开发记录汇总、日期计算、摘要计算、文本行统计四个小节边界与依赖说明补齐退出码 2（argparse 校验失败）与退出码 1（运行时错误）口径；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `013c44052d6ed3c9eee596b769a84043ffda6346`。
- 运行方式：`python3 tools/dev_summary.py --limit abc`（非整数退出码 2）；`python3 tools/dev_summary.py --limit 0`（小于 1 退出码 1）；`python3 tools/hash_digest.py text`（缺少位置参数退出码 2）；`python3 tools/date_calculator.py add 2026-12-10 -999999999`（偏移超范围退出码 1）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 文本与文件输入同时提供时文件优先边界 README 补齐

- 本轮思考：复核各文本、编码与表格 CLI 的 `read_text` / `read_source` 分支后发现，既有 README 只记录缺失输入与文件不可读时的退出码，未说明命令行文本与 `--file` 同时提供时的取值顺序；多数脚本先判 `args.file`，文件内容优先、命令行文本被忽略。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐该优先级说明；`text_stats.py` 两者同时提供时仍由 argparse 报错退出码 2，`choice_picker.py` 为候选项合并而非文件优先，两者保持原有说明未改动。
- 改动：`tools/README.md` 词频统计、Base64、JSON 格式化、大小写转换、文本反转、文本重复、行去重、URL 编解码、HTML 转义、行排序、行换行、行编号、字面量替换、行过滤、空白规范化、表格列提取、表格行筛选、数值汇总、字符信息、行合并、拆分与行数统计等小节补充“同时提供两者时以 `--file` 内容为准，`--text`（或命令行文本）被忽略”；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `bc9b8c12c14ba549d4bd320413d3ef227a0426d1`。
- 运行方式：`python3 tools/word_frequency.py "CLI_ONLY" --file tools/sample.csv`（按文件内容统计，命令行文本被忽略）；`python3 tools/base64_codec.py encode "CLI_ONLY" --file tools/sample.csv`；`python3 tools/line_dedupe.py --text "CLI_ONLY" --file tools/sample.csv`。
- 校验：本地克隆与 `origin/main` 一致；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 文本统计工具输入校验退出码边界 README 补齐

- 本轮思考：复核 `tools/text_stats.py` 的 `parse_args` 与文件读取分支后发现，既有 README 将输入方式冲突记为“由 argparse 报错退出”，未区分退出码 2；缺失输入（既无位置参数文本也无 `--file`）同样走 `parser.error`、退出码 2，而文件不存在或不可读为运行时错误、退出码 1。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐退出码区分。
- 改动：`tools/README.md` 文本统计小节边界说明拆分 argparse 校验失败退出码 2 与文件读取运行时错误退出码 1；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `4a94af39af05b04fac4306102923550fc4e023c3`。
- 运行方式：`python3 tools/text_stats.py`（缺失输入退出码 2）；`python3 tools/text_stats.py --text "a" --file tools/README.md`（输入冲突退出码 2）；`python3 tools/text_stats.py --file no-such-file.md`（文件不可读退出码 1）。
- 校验：本地克隆与 `origin/main` 一致；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 颜色与时间戳工具退出码边界 README 补齐

- 本轮思考：复核 `tools/color_converter.py`、`tools/timestamp_converter.py` 的 argparse 类型校验分支与运行时错误分支后发现，颜色小节既有 README 将格式错误统一记为退出码 1，但通道值不是数字时由 argparse 类型校验报错、退出码为 2；时间戳小节对非数字时间戳与非法日期格式只写非零退出码，未区分同样由 argparse 报错的退出码 2。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐退出码区分。
- 改动：`tools/README.md` 颜色转换、Unix 时间戳转换两个小节边界说明拆分 argparse 校验失败退出码 2 与运行时错误退出码 1；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `a394302777319318edb297ded9b89b2213d3a876`。
- 运行方式：`python3 tools/color_converter.py rgb --r abc --g 58 --b 237`（非数字通道退出码 2）；`python3 tools/color_converter.py rgb --r 300 --g 58 --b 237`（通道越界退出码 1）；`python3 tools/timestamp_converter.py from-time abc`（非数字时间戳退出码 2）；`python3 tools/timestamp_converter.py to-time 2026-13-01`（非法日期退出码 2）。
- 校验：本地克隆与 `origin/main` 一致；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-25 参数校验退出码与姓名分隔方式 README 补齐

- 本轮思考：复核 `amount-splitter.py`、`percent_calculator.py`、`number_inspector.py`、`date_calculator.py` 的 argparse 校验分支与运行时错误分支后发现，既有 README 统一写作“非零退出码”，未区分 argparse 类型或校验失败的退出码 2，以及日期年龄反向等运行时错误的退出码 1；账单分摊 `--names` 也未说明命令行按空格接收多个姓名、逗号保持为整体。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 账单分摊、百分比、整数分析、日期计算四个小节边界说明拆分退出码 2 与运行时非零退出，并补充姓名空格分隔、逗号不拆分；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `1d6b1d42a1ae5606dea46aed6f33f427d6a41f34`。
- 运行方式：`python3 tools/amount-splitter.py --total 10 --people 2 --names 张三 李四`；`python3 tools/number_inspector.py gcd 12 18`；`python3 tools/date_calculator.py age 2024-02-29 --today 2026-12-10`。
- 校验：本地克隆与 `origin/main` 一致；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-24 文本行换行超长单词字符拆分 README 补齐

- 本轮思考：复核 `tools/line_wrap.py` 的 `wrap_line`、`split_long_word` 与 `tools/README.md` 后发现，既有换行小节记录了宽度、缩进、空行选项与宽度/缩进校验，未说明长度超过行宽的单个单词无法在空格处断开时会按字符拆成多行；该行为只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐说明。
- 改动：`tools/README.md` 文本行换行小节边界说明补充超长单词按字符拆分多行的行为；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `d872fa912ff57203336bf37f921295056cb98f92`。
- 运行方式：`python3 tools/line_wrap.py --text "abcdefghijklmnopqrstuvwxyz" --width 8`；超长单词在扣除缩进后的行宽内按字符分段输出。
- 校验：本地克隆静态核对 `split_long_word` 分段逻辑并实测超长单词按字符换行；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-24 路线图标注大小写重复脚本待确认范围

- 本轮思考：复核 `docs/roadmap.md` 阶段四待办与 `tools/text_case.py`、`tools/text_case_convert.py` 后确认，两个脚本的大小写转换逻辑等价，差异仅在模块文档字符串与 argparse 帮助文案；路线图原有条目只写“重复内容”，未标出具体候选，也未明确自动轮次不能执行删除或合并。本轮仅补充人工确认范围说明，不改动源码、测试或页面。
- 改动：`docs/roadmap.md` 阶段四待办项补充重复候选文件名、等价依据与“自动轮次不执行删除或合并”的边界；脚本源码、桌面逻辑、测试、页面与其他文档未改动；路线图提交 `f0eddc14f4c7dd51a34787a05bbf79b30158d48e`。
- 运行方式：本地使用 `diff -u tools/text_case.py tools/text_case_convert.py` 复核差异；两个脚本的 `transform`、输入读取与参数分支保持一致。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善路线图文档说明，不删除文件，不合并重复脚本，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-24 进制转换基数别名 README 补齐

- 本轮思考：复核 `tools/number_base_converter.py` 的 `BASE_ALIASES` 与 `tools/README.md` 后发现，既有边界说明只写“及其别名”，未列出脚本实际接受的短别名；源码将 `bin`、`oct`、`dec`、`hex` 分别映射到二进制、八进制、十进制、十六进制，使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐别名名称。
- 改动：`tools/README.md` 进制转换小节边界说明补充别名 `bin`、`oct`、`dec`、`hex`；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `337efcb732e091bf47d74259dcc8df6dc312c055`。
- 运行方式：`python3 tools/number_base_converter.py 1010 --from bin --to dec`；`python3 tools/number_base_converter.py ff --from hex --to oct`；短别名与全称等价，比较时忽略大小写。
- 校验：本地克隆静态核对 `BASE_ALIASES` 映射并实测短别名被接受；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-24 行过滤前后缀匹配互斥模式 README 补齐

- 本轮思考：复核 `tools/line_filter.py` 的 `add_mutually_exclusive_group`（`--starts-with`、`--ends-with`）与 `tools/README.md` 后发现，既有行过滤小节分别给出前缀与后缀匹配示例，但未说明两个匹配模式互斥；源码将二者放入同一互斥组，同时传入时 argparse 报错退出，两者均不指定时按包含匹配。使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐该说明。
- 改动：`tools/README.md` 文本行过滤小节选项行补充前后缀匹配互斥关系与缺省包含匹配；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `ebd77facdd165025e634cbbfd615a101338e630b`。
- 运行方式：`python3 tools/line_filter.py --file tools/README.md --find "##" --starts-with`；`python3 tools/line_filter.py --file tools/README.md --find "##" --ends-with`；两个标志同时传入时 argparse 以退出码 2 报错退出。
- 校验：本轮在本地克隆静态核对 `line_filter.py` 的互斥参数组定义与 `line_matches` 分支，并实测同时传入两个标志被 argparse 拒绝；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-24 Base64 解码 --file 用法与空白字符拒绝边界 README 补齐

- 本轮思考：复核 `tools/base64_codec.py` 的 `encode`、`decode` 子命令与 `tools/README.md` 后发现，既有文件输入示例只展示 `encode --file`，未说明 `decode` 同样支持 `--file` 读取本地 Base64 文本文件；边界说明也未记录解码经严格校验，输入中的空格与换行等空白字符会被拒绝。使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐该说明。
- 改动：`tools/README.md` Base64 小节补充解码文件输入示例，并在边界说明中补充空白字符拒绝；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `53467d8756f1111a72387cf18e2dd13e0d42e333`，变更记录随本轮提交追加。
- 运行方式：`python3 tools/base64_codec.py decode --file encoded.b64`；`python3 tools/base64_codec.py decode SGVsbG8gZG91YmFv`；解码输入中的空格、换行等空白字符按非法 Base64 报错并以退出码 1 结束。
- 校验：本轮在本地克隆静态核对 `base64_codec.py` 的 `decode_parser` `--file` 参数与 `b64decode(..., validate=True)` 严格校验分支，并核对 README 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-24 JSON 格式化 --sort-keys 适用范围 README 补齐

- 本轮思考：复核 `tools/json_formatter.py` 的 `format`、`minify`、`validate` 子命令与 `tools/README.md` 后发现，既有示例使用 `--sort-keys`，但 README 未说明该选项开启后按对象键名排序输出，且仅 `format` 与 `minify` 支持；`validate` 只校验合法性，不输出排序后的 JSON。使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐该说明。
- 改动：`tools/README.md` JSON 小节选项行补充 `--sort-keys` 适用范围；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `b581584a0f80b2c18da0b9365b78bc4df9ecda6d`。
- 运行方式：`python3 tools/json_formatter.py format --text '{"b":2,"a":1}' --sort-keys`；`minify` 子命令同样支持；`validate` 仅校验合法性，不输出排序后的 JSON。
- 校验：本轮在本地克隆静态核对 `json_formatter.py` 的 `sort_keys` 传参与子命令分支，并核对 README 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-23 UUID 生成工具 --count 缺省值 README 补齐

- 本轮思考：复核 `tools/uuid_generator.py` 的 `--count` 参数（`type=int, default=1`，`MAX_COUNT=100`）与 `tools/README.md` 后发现，既有 UUID 小节只记录取值范围 1 到 100，未写明缺省值 `1`；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐该说明。
- 改动：`tools/README.md` UUID 小节边界说明补充 `--count` 缺省为 `1`；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `4f737effdb8a71b1a22bb8df6c5065998b2c9fe3`。
- 运行方式：`python3 tools/uuid_generator.py`（缺省生成 1 个 UUID v4）；`python3 tools/uuid_generator.py --count 3`；`python3 tools/uuid_generator.py --count 2 --uppercase --no-hyphens`。
- 校验：本轮在本地克隆静态核对 `uuid_generator.py` 的 `default=1` 与 `MAX_COUNT=100`，并核对 README 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-23 表格行筛选文本比较运算符 README 补齐

- 本轮思考：复核 `tools/table_row_filter.py` 的 `TEXT_OPERATORS`、`NUMERIC_OPERATORS` 与 `tools/README.md` 后发现，既有行过滤小节只列出数值比较运算符 `gt`、`gte`、`lt`、`lte`，未说明源码同时支持的文本比较运算符 `equals`、`contains`、`starts-with`、`ends-with`；桌面端工具定义的比较方式选项与命令行一致，使用者只能从源码推断文本分支。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐该说明。
- 改动：`tools/README.md` 表格行筛选小节选项行补充文本比较运算符；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `33264df94b06f6d4bfd7618b1b54c7c3d6da112d`。
- 运行方式：`python3 tools/table_row_filter.py --file tools/sample.csv --header --column name --operator equals --value Bob`；`python3 tools/table_row_filter.py --file tools/sample.csv --header --column age --operator gte --value 25`；文本运算符按字符串比较，数值运算符按 Decimal 比较。
- 校验：本轮在本地克隆静态核对 `table_row_filter.py` 的运算符集合与 `matches` 分支，并核对 README 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-23 进制转换位置参数前导正负号 README 边界补齐

- 本轮思考：复核 `tools/number_base_converter.py` 的 `int(args.number, source_base)` 与 `tools/README.md` 后发现，既有进制转换小节记录了基数白名单、别名与数字字符匹配要求，未说明位置参数允许携带前导正负号；源码对正负号前缀剥离后再按源基数解析，负数与正数均可正常转换；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐该边界说明。
- 改动：`tools/README.md` 进制转换小节边界说明补充位置参数可带前导正负号；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `e79f8769eb39a387591886b9d02c6eb26c286d0a`。
- 运行方式：`python3 tools/number_base_converter.py -10 --from decimal --to binary`；`python3 tools/number_base_converter.py +10 --from decimal --to binary`；带前导正负号的整数按源基数解析并输出目标进制结果。
- 校验：本轮在本地克隆（与 origin/main 一致，HEAD `e79f876`）静态核对 `number_base_converter.py` 的符号剥离与 `int(..., base)` 解析分支，并核对 README 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。
