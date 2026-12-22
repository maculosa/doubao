## 2026-12-22 文本统计工具单词/行/字符计数规则 README 补齐

- 本轮思考：复核 `tools/text_stats.py` 的 `count_stats` 与 `tools/README.md` 后发现，既有文本统计小节只列出五项统计内容与输入冲突、文件不可读边界，未记录行数切分方式、单词的空白切分规则、空文本单词数，以及字符数按 Unicode 码点、UTF-8 字节数按编码后字节长度的计数口径；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐该计数规则说明。
- 改动：`tools/README.md` 文本统计小节统计内容说明补充行数按 `splitlines()` 切分、单词按任意连续空白切分且连续空白只计为一个分隔符、空文本单词数为 0、字符数按 Unicode 码点计数、UTF-8 字节数按编码后字节长度统计；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `2fad8acd1054126eb4854674140df917d8f9f4e0`。
- 运行方式：`python3 tools/text_stats.py "Hello doubao"`；`python3 tools/text_stats.py "a b  c"`；空文本 `python3 tools/text_stats.py ""` 单词数为 0。
- 校验：本轮在本地克隆静态核对 `text_stats.py` 的 `splitlines()`、`str.split()`、`len(str)` 与 `len(text.encode("utf-8"))` 计数分支，并核对 README 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档计数规则说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-22 桌面端忽略大小写 foldCase 比较边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/core/text.ts` 的 `foldCase`、行去重、行排序、行过滤、字面量替换与表格行筛选分支后发现，既有 usage-boundaries 条目记录了命令行侧 Unicode `casefold()` 折叠，但桌面端开启“比较时忽略大小写”后的比较规范化方式尚未单独说明；源码中比较双方先经 `foldCase`（`toLocaleLowerCase` 本地化小写，作为 Python `casefold` 的桌面近似）处理，规范化只作用于比较键、不改变输出文本；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐该边界说明。
- 改动：`docs/usage-boundaries.md` 新增桌面端文本行与表格筛选工具忽略大小写边界条目，覆盖行去重、行排序、行过滤、字面量替换与表格行筛选的 `foldCase` 比较规范化范围；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `c161bff2f86fabb931e3815f12850820924ece72`。
- 运行方式：桌面端打开行去重、行排序、行过滤、字面量替换或表格行筛选工具，开启“比较时忽略大小写”后填写混合大小写候选项与查找内容，观察比较结果；输出文本保持原始大小写。
- 校验：本轮在本地克隆（与 origin/main 一致，HEAD `da55407`）静态核对 `text.ts` `foldCase` 及各工具忽略大小写分支的比较键规范化逻辑；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-21 五个命令行工具 argparse 默认值 README 边界补齐

- 本轮思考：逐脚本复核 argparse `default=` 与 `tools/README.md` 选项说明后发现，日期计算、开发记录汇总、URL 编解码、字面量替换与空白规范化五个小节此前只记录参数取值范围与失败边界，未写明若干选项的缺省取值；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐这些默认值说明。
- 改动：`tools/README.md` 日期计算小节补充 `--today` 留空时默认使用系统当天日期；开发记录汇总小节补充 `--limit` 缺省 `3`；URL 编解码小节补充 `--safe` 缺省为空字符串；字面量替换小节补充 `--replace` 缺省为空字符串（即删除匹配片段）、`--max` 缺省 `0`（替换全部匹配）；空白规范化小节补充 `--trim`、`--collapse-spaces`、`--keep-empty` 缺省关闭；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `e30ff70907a0eeb67726beead93a804b1bf6795b`。
- 运行方式：`python3 tools/date_calculator.py age 2024-02-29`；`python3 tools/dev_summary.py`；`python3 tools/url_codec.py encode "中文 空格"`；`python3 tools/text_replace.py --text "apple apple" --find apple`；`python3 tools/text_normalize.py --text "  apple  "`；缺省选项按上述默认值生效。
- 校验：本轮在本地克隆（与 origin/main 一致，HEAD `addfad42`）静态核对各脚本 argparse 默认值声明与 README 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档默认值边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-21 命令行工具 argparse 默认值 README 边界补齐

- 本轮思考：逐脚本复核 argparse `default=` 与 `tools/README.md` 选项说明后发现，进制转换、时间戳转换、账单分摊、词频统计与文本行换行五个小节此前只记录参数取值范围与失败边界，未写明若干选项的缺省取值；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐这些默认值说明。
- 改动：`tools/README.md` 进制转换小节补充 `--from` 缺省十进制 `decimal`、`--to` 缺省二进制 `binary`；时间戳转换小节补充 `--unit` 缺省秒 `seconds`；账单分摊小节补充 `--tip` 缺省 `0`；词频统计小节补充 `--top` 缺省 `10`、`--min-length` 缺省 `1`、`--sort` 缺省按词频 `count`；文本行换行小节补充 `--width` 缺省 `80`、`--indent` 缺省为空串；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `a1f07c145c4877f8f0464e4c29e21d828daa6639`。
- 运行方式：`python3 tools/number_base_converter.py 255`；`python3 tools/timestamp_converter.py from-time 1796917404`；`python3 tools/amount-splitter.py --total 128.60 --people 4`；`python3 tools/word_frequency.py "apple banana apple" --top 3`；`python3 tools/line_wrap.py --text "long text here"`；缺省选项按上述默认值生效。
- 校验：本轮在本地克隆（与 origin/main 一致，HEAD `6f42009`）静态核对各脚本 argparse 默认值声明与 README 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档默认值边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-21 随机选择命令行种子可复现边界 README 补齐

- 本轮思考：复核 `tools/choice_picker.py` 的 `--seed` 参数与 `tools/README.md` 后发现，既有随机选择小节记录了候选项输入、文件读取与抽样数量边界，但未说明种子参数的取值类型、留空行为与非法种子的退出方式；源码中 `--seed` 声明为 `type=int`，填写整数种子后同一候选项集合与同一子命令结果可复现，留空时由 `random.Random()` 使用系统随机源，种子非整数时由 argparse 报错并以退出码 2 结束；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐该边界说明。
- 改动：`tools/README.md` 随机选择小节边界说明补充 `--seed` 接受整数种子、填写后结果可复现、留空使用系统随机源，以及种子不是整数时 argparse 报错并以退出码 2 结束；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `d31d759e87cfb43fbdb98e05ee3dbb9c1267fff0`。
- 运行方式：`python3 tools/choice_picker.py pick --items 早饭,午饭,晚饭 --seed 42`；同一候选项集合与子命令重复填写相同整数种子时结果一致；种子填非整数时由 argparse 报错退出。
- 校验：本轮在本地克隆（与 origin/main 一致）静态核对 `choice_picker.py` 的 `--seed` `type=int` 声明、`random.Random(args.seed)` 构造与留空默认随机源分支，并核对 README 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-21 侧栏搜索匹配方式与命令面板检索边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/ui/Sidebar.tsx` 的 `matches` 与 `docs/usage-boundaries.md` 后发现，既有命令面板条目已记录匹配等级顺序、拼音覆盖与容错限制，但侧栏搜索的匹配方式未单独说明；源码中侧栏查询去除首尾空白并转小写后，仅在工具名称、描述与关键词中做纯文本包含判断，不匹配分类名称，也不走拼音派生或容错近似，与命令面板的多级检索相互独立；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐该检索边界说明。
- 改动：`docs/usage-boundaries.md` 命令面板与侧栏列表展示边界条目末尾补充侧栏纯文本包含匹配范围，以及不匹配分类名称、不使用拼音派生或容错近似的说明；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `674fb2ced96fdfc4d3756de919f43537b15a52e0`。
- 运行方式：桌面端在侧栏搜索框输入工具名称、描述片段或关键词，观察命中工具；分类名称、拼音拼写或近似拼写不会触发侧栏匹配。
- 校验：本轮在本地克隆（与 origin/main 一致，HEAD `20f1391`）静态核对 `Sidebar.tsx` `matches` 的名称、描述、关键词包含匹配与小写、去空白分支，并核对 usage-boundaries 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-20 账单分摊默认命名与尾差归属 README 边界记录

- 本轮思考：复核 `tools/amount-splitter.py` 与 `tools/README.md` 后发现，账单分摊小节此前只记录总额与小费非负、人数至少为 1、姓名数量须与人数一致等校验边界，未记录未提供姓名时的默认命名规则，以及总额加小费先按分取整、每人份额四舍五入到分、分摊尾差由最后一位成员承担的归属规则；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下，把上一轮 README 改动补记到变更记录。
- 改动：`docs/changelog.md` 顶部新增本轮条目，记录 README 提交 `f68b920489a41050d34c7dfc71bfc3becf80d11d`；脚本源码、桌面逻辑、测试、页面与其他文档未改动。
- 运行方式：`python3 tools/amount-splitter.py --total 128.60 --people 4`；未提供 `--names` 时成员按“成员 1”“成员 2”……顺序命名，最后一位成员承担分摊尾差。
- 校验：本轮在本地克隆中运行 `python3 tools/check_tools.py`（39 个工具引用、48 个 HTML 本地链接可解析，Python 语法检查通过）与 `python3 tools/cleanup_report.py`（42 个候选文件、失效链接 0）；静态核对 `amount-splitter.py` 的默认命名列表、份额取整与尾差归末位成员分支，README 描述与源码一致。
- 提交说明：仅完善变更记录文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-19 行去重/排序/过滤忽略大小写 Unicode casefold 比较 README 边界补齐

- 本轮思考：复核 `tools/line_dedupe.py` 的 `make_key`、`tools/line_sort.py` 的 `sort_key` 与去重键、`tools/line_filter.py` 的 `normalize` 及 `tools/README.md` 后发现，既有三个行工具小节只把 `--ignore-case` 描述为“忽略大小写”，未记录比较前使用 Unicode `casefold()` 规范化；源码在忽略大小写分支统一调用 `str.casefold()`，可覆盖非 ASCII 字符的 Unicode 大小写折叠（区别于仅转小写的 `lower()`），使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 文本行去重、文本行排序、文本行过滤三个小节的 `--ignore-case` 选项说明补充按 Unicode casefold 规范化后比较；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `048b9e587a723de63b1a46085087c8abcc038bcb`。
- 运行方式：`python3 tools/line_dedupe.py --file tools/README.md --ignore-case`；`python3 tools/line_sort.py --text "banana\nApple\napple" --ignore-case`；`python3 tools/line_filter.py --file tools/README.md --find choice_picker --ignore-case`；忽略大小写比较以 Unicode casefold 结果为准。
- 校验：本轮在云端环境静态核对 `line_dedupe.py` `make_key` 的 `key.casefold()`、`line_sort.py` `sort_key` 与去重 `key` 的 `casefold()`、`line_filter.py` `normalize` 的 `value.casefold()` 分支，并核对 README 新增描述；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-19 日期差整周余数输出 README 说明补齐

- 本轮思考：复核 `tools/date_calculator.py` 的 `diff_dates` 与 `tools/README.md` 后发现，既有日期计算小节记录了日期格式、生日晚于参考日期与偏移天数非整数等失败边界，但未记录日期差在相差天数满整周时额外输出的“约 X 周 Y 天”整周余数说明行；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 日期计算小节新增日期差输出说明，写明除相差天数外，相差天数满 7 天及以上时额外输出一行“约 X 周 Y 天”的整周余数说明，不足整周时只输出相差天数；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `7c0b9572e592788dffbf0400be1b6474c0287139`。
- 运行方式：`python3 tools/date_calculator.py diff 2026-12-01 2026-12-10`；相差天数达到整周时结果区除天数外另附整周余数说明行。
- 校验：本轮在云端环境静态核对 `date_calculator.py` `diff_dates` 的 `divmod(delta, 7)` 与 `if weeks` 额外输出分支，并核对 README 新增描述；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档输出说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-19 数值汇总平均值 Decimal 精度 README 边界补齐

- 本轮思考：复核 `tools/number_stats.py` 的 `summarize`、`format_decimal` 与 `tools/README.md` 后发现，既有数值汇总小节已记录数值排序、中位数奇偶取值、输出尾零去除与负零显示，但未区分总和、中位数、最值的精确 Decimal 计算与平均值除法的精度处理；源码中 `average = total / Decimal(count)` 走 Decimal 默认上下文 28 位有效数字精度，使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 数值汇总小节边界说明补充总和、中位数、最小值与最大值按 Decimal 精确计算，平均值除法按 Decimal 默认 28 位有效数字精度保留；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `f80010b5b206111edaf677e15ce0d0501b56ae38`。
- 运行方式：`python3 tools/number_stats.py --text "1,2,3,4,5"`；平均值由总和除以条数得到，除法按默认 28 位有效数字精度计算，输出再去除小数末尾多余的零。
- 校验：本轮在云端环境静态核对 `number_stats.py` `summarize` 的 `average = total / Decimal(count)` 除法分支与 `format_decimal` 尾零去除、负零转 0 分支，并核对 README 新增描述；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-19 URL 解码容错行为 README 边界补齐

- 本轮思考：复核 `tools/url_codec.py` 的 `decode` 与 `tools/README.md` 后发现，既有 URL 小节只记录缺省输入与文件不可读边界，未记录解码对无法解析的百分号序列、坏 UTF-8 字节与加号的处理方式；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` URL 百分号编解码小节边界说明补充无法解析的百分号序列原样保留、坏 UTF-8 字节使用替换字符、加号保持原样不转换为空格；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `2f9e4d44f87222f4089c00e1f10d848042f89cf8`。
- 运行方式：`python3 tools/url_codec.py decode "%ZZ a+b"`；非法百分号序列与加号按字面保留，坏 UTF-8 字节显示为替换字符。
- 校验：本轮在云端环境静态核对 `url_codec.py` `decode` 调用标准库 `unquote`（解码错误按替换字符处理、不把加号转为空格）分支，并核对 README 新增描述；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-19 数值汇总中位数排序规则与小数尾零输出 README 边界补齐

- 本轮思考：复核 `tools/number_stats.py` 的 `summarize`、`format_decimal` 与 `tools/README.md` 后发现，既有数值汇总小节只记录了输入缺失、文件不可读、无效条目跳过与空数值报错边界，未记录可解析数值的排序方式、中位数在奇数与偶数个数下的取值规则，以及输出数值去除小数末尾多余零、负零显示为 0 的格式处理；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 数值汇总小节边界说明补充可解析数值先按精确十进制升序排序，中位数在个数为奇数时取中间项、为偶数时取中间两项平均值，输出数值去除小数末尾多余零且负零显示为 `0`；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `b89a9c91460bb851fdc9deea85f94d8c10eca12b`。
- 运行方式：`python3 tools/number_stats.py --text "5,1,3,2,4"`；奇数个数值取中间项，偶数个数值取中间两项平均值；输出结果不保留小数末尾多余的零。
- 校验：本轮在云端环境静态核对 `number_stats.py` `ordered = sorted(numbers)` 升序排序、`count % 2` 奇数取 `ordered[middle]`、偶数取 `(ordered[middle - 1] + ordered[middle]) / 2` 平均分支，以及 `format_decimal` 的 `normalize` 尾零去除与 `-0` 转 `0` 分支，并核对 README 新增描述；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-19 百分比输出两位小数与时间戳整数秒截断 README 边界补齐

- 本轮思考：复核 `tools/percent_calculator.py` 的 `format_decimal` 与 `tools/timestamp_converter.py` 的 `to_epoch` 及 `tools/README.md` 后发现，既有百分比小节只记录输入可解析、旧值与整体非零、非法参数退出，未记录展示数值与结果的小数位数和舍入方式；时间戳小节记录了数字解析、范围报错、日期格式与时区解析，未记录日期时间转时间戳时返回整数秒、小数秒向零取整；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 百分比计算小节边界说明补充展示的数值与结果均按 ROUND_HALF_UP 四舍五入保留两位小数；Unix 时间戳转换小节边界说明补充日期时间转时间戳返回整数秒、小数秒向零取整；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `06dcadc70dd44783eb6d89140bf8a1b233007656`。
- 运行方式：`python3 tools/percent_calculator.py of --number 240 --percent 15`；`python3 tools/timestamp_converter.py to-time 2026-12-11 --utc`；百分比输出各数值与结果保留两位小数，时间戳输出为整数 Unix 秒。
- 校验：本轮在云端环境静态核对 `percent_calculator.py` `format_decimal` 的 `quantize(Decimal("0.01"), ROUND_HALF_UP)` 分支，以及 `timestamp_converter.py` `int(moment.timestamp())` 向零取整分支，并核对 README 新增描述；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-19 词频片段定义与数值汇总无效条目展示 README 边界补齐

- 本轮思考：复核 `tools/word_frequency.py` 的 `TOKEN_RE`、`count_tokens` 与 `tools/number_stats.py` 的 `parse_numbers` 及 `tools/README.md` 后发现，既有词频小节只记录了参数范围与缺省输入、文件不可读边界，未记录统计片段的字符定义（连续字母、数字或汉字，下划线与其他非字词字符作为分隔符）、忽略大小写前的处理顺序，以及过滤后无符合条件片段时的非报错输出；数值汇总小节只记录了空数值报错，未区分未开启 `--skip-invalid` 时无效条目报错退出、开启后无效条目被跳过且不计入统计这两种行为。使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 词频统计小节新增片段定义说明，并补充无符合长度条件片段时输出提示文本、不以非零退出码结束；数值汇总小节边界说明补充 `--skip-invalid` 开启前后无效条目的不同处理方式；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `d19427d737757e1c1844c1b98ddead41e11fdb69`。
- 运行方式：`python3 tools/word_frequency.py "apple banana apple" --top 3 --min-length 1`；`python3 tools/number_stats.py --text "10;20;abc" --delimiter semicolon --skip-invalid`；无效条目在跳过模式下不计入数量、总和与中位数等统计。
- 校验：本轮在云端环境静态核对 `word_frequency.py` `TOKEN_RE = re.compile(r"[^\W_]+", re.UNICODE)` 的片段字符集合、`keep_case` 关闭时先转小写、空结果 `print("没有符合条件的文本片段。")` 分支，以及 `number_stats.py` 无效条目收集、`skip_invalid` 报错与跳过分支；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-19 文本替换替换文本 `$` 字面量规则 README 边界补齐

- 本轮思考：复核 `tools/text_replace.py` 的 `replace_text` 与 `tools/README.md` 后发现，既有文本字面量替换小节只说明查找内容按字面量处理、特殊字符不作为正则语法，未记录替换文本本身的处理方式；源码在 `re.subn` 中使用 `lambda _match: args.replace` 直接返回替换文本，替换字符串中的 `$`（如 `$1`、`$&`）不会展开为正则反向引用或匹配内容，使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 文本字面量替换小节选项说明补充查找内容与替换文本均按字面量处理，特殊字符以及替换文本中的 `$` 不会作为正则语法或反向引用解析；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `7e2d049755cca6d62b3bf2a885761f867885699d`。
- 运行方式：`python3 tools/text_replace.py --text "apple apple" --find apple --replace 'banana $1'`；替换文本中的 `$1` 按字面输出，不引用正则匹配分组。
- 校验：本轮静态核对 `text_replace.py` `re.subn` 传入 `lambda` 返回 `args.replace`、未启用反向引用展开，并核对 README 新增描述；改动前本地 `docs/changelog.md` 与远端 blob `b5c15b29b1fe671ffc1cc37fc1105d1dd10e6996` 字节一致；未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 行排序数值分组与十进制比较规则 README 边界补齐

- 本轮思考：复核 `tools/line_sort.py` 的 `sort_key` 与 `tools/README.md` 后发现，既有行排序小节只记录输入缺失、文件不可读等失败边界，未记录 `--numeric` 数值排序时数值行与非数值行的先后分组，以及数值之间的精确十进制比较方式；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 文本行排序小节边界说明补充 `--numeric` 模式下可解析为数值的行排在非数值行之前，数值之间按精确十进制比较，其余行按文本比较；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `8c6b5074d64ddc418c676eac650835b6194152d0`。
- 运行方式：`python3 tools/line_sort.py --text "10\n2\napple\n1" --numeric`；数值行先按十进制大小排列，文本行排在其后。
- 校验：本轮在云端环境静态核对 `line_sort.py` `sort_key` 的数值组 `(0, Decimal, compare)` 与非数值组 `(1, Decimal(0), compare)` 分组键，以及 README 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 数值汇总中位数偶数项平均与排序规则边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/core/text.ts` 的 `summarizeNumbers` 与 `docs/usage-boundaries.md` 后发现，既有数值汇总条目记录了分隔符拆分、首尾空白清理、末尾 `%` 去除、无效项与空数值报错，但未记录可解析数值的排序方式，以及偶数项个数时中位数取中间两项平均值的规则；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐这些边界说明。
- 改动：`docs/usage-boundaries.md` 的桌面表格与数值汇总条目补充可解析数值先按精确十进制升序排序，中位数在个数为奇数时取中间项、为偶数时取中间两项平均值；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `0d068e8c6e09f53da520fe48e83e159c2101edd8`。
- 运行方式：桌面端打开数值汇总工具，填写偶数个或奇数个可解析数值，观察中位数结果；混合有效与无效条目时按既有跳过或报错分支处理。
- 校验：本轮在云端环境静态核对 `text.ts` `summarizeNumbers` 的 `numbers.sort(compareDecimal)` 升序排序、`count % 2` 奇数取 `numbers[middle]`、偶数取 `(numbers[middle - 1] + numbers[middle]) / 2n` 平均分支，并核对 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 日期差、年龄借位、时区解析与时间戳输出边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/time.ts` 的 `diffDates`、`calculateAge`、`parseDateTime`、`toEpoch` 与 `fromEpoch` 及 `docs/usage-boundaries.md` 后发现，既有日期与时间戳条目只记录公历日期范围、Date 可表示范围和秒/毫秒单位，未记录日期差的周数与余数天输出、年龄年月日借位规则、ISO 时区偏移格式、微秒补齐、秒向零取整、无时区输入的本地时区处理，以及时间戳转日期的三行输出；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐这些边界说明。
- 改动：`docs/usage-boundaries.md` 的桌面非整数条目补充日期差绝对天数与整周余数天说明、年龄借位计算与生日晚于参考日期报错、`Z`/`±HH:MM`/`±HHMM` 时区偏移解析、小数秒补齐 6 位微秒、BigInt 微秒计算与秒向零取整、无时区且关闭 UTC 时按本地时区解析、时间戳转日期三行输出；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `bda00e4b603be397369371cad5c5e171e192cdfc`。
- 运行方式：桌面端打开日期计算分别查看日期差、日期偏移与年龄结果；打开时间戳转换填写带时区或不带时区的日期时间，以及秒/毫秒时间戳，观察输出行与时区处理。
- 校验：本轮在云端环境静态核对 `time.ts` `diffDates` 的绝对天数与周余数分支、`calculateAge` 借位与生日先后校验、`parseDateTime` 偏移正则与小数秒补齐、`toEpoch` BigInt 微秒与除秒截断、`fromEpoch` 三行输出分支，并核对 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 UUID 生成输出格式边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/convert.ts` 的 `runUuid` 与 `docs/usage-boundaries.md` 后发现，既有条目只记录 UUID 生成数量 1–100，未记录默认输出形式与大写、去连字符两种格式开关；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐该格式边界说明。
- 改动：`docs/usage-boundaries.md` 的桌面数值条目补充 UUID 默认输出小写带连字符的 v4 标识，可切换为大写或移除连字符输出 32 位十六进制字符串；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `12433fcc57cf2117c603a05e00cce1d5357c9578`。
- 运行方式：桌面端打开 UUID 生成工具，切换“使用大写”与“移除连字符”开关，观察每行标识的大小写与连字符形式。
- 校验：本轮在云端环境静态核对 `convert.ts` `runUuid` 的 `randomUUID()` 默认小写带连字符、`noHyphens` 正则移除连字符得到 32 位十六进制、`uppercase` 转大写分支，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 账单分摊姓名拆分与尾差规则、Base64 空白拒绝边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/number.ts` 的 `splitBill`、`desktop/src/tools/convert.ts` 的 `decodeBase64` 与 `docs/usage-boundaries.md` 后发现，既有条目记录了账单总额与小费非负、姓名数量一致以及 Base64 字母表与填充规则，但未记录姓名同时按英文与中文逗号拆分、份额到分取整与尾差归最后一人的分摊规则，也未记录 Base64 解码拒绝输入中的空格与换行；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐这些边界说明。
- 改动：`docs/usage-boundaries.md` 桌面数值条目补充成员姓名按英文逗号与中文逗号拆分、去除首尾空白并忽略空项、每人份额四舍五入到分、分摊尾差由最后一位成员承担；编码条目补充 Base64 解码输入中的空格与换行同样会被拒绝；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `c1ca4152faf8f914c7480dd9506f3e13be573a13`。
- 运行方式：桌面端打开账单分摊工具，姓名栏用英文或中文逗号分隔多人并观察份额与尾差说明；打开 Base64 编解码选择解码，在待解码文本中加入空格或换行，观察既有格式校验提示。
- 校验：本轮在云端环境静态核对 `number.ts` `splitBill` 的 `/[,，]/u` 拆分、trim 与空项过滤、`roundDecimal` 到分以及最后一位成员承担尾差分支，`convert.ts` `BASE64_PATTERN` 不含空白字符、空格与换行导致匹配失败的拒绝分支，并核对 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 URL 解码容错、十进制输出格式与候选项拆分边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/convert.ts`、`desktop/src/core/decimal.ts`、`desktop/src/tools/time.ts` 与 `docs/usage-boundaries.md` 后发现，既有条目记录了 URL 编码保留字符、十进制指数范围、除法有效位数、除数为 0 报错与随机种子规则，但未记录 URL 解码对非法百分号序列、坏 UTF-8 字节与加号的处理方式，十进制结果的输出格式（普通十进制、不用科学计数法、去除尾零），以及候选项换行与逗号两种拆分规则；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐这些边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”编码条目补充 URL 解码对无法解析的百分号序列原样保留、坏 UTF-8 字节使用替换字符、加号保持原样；数值条目补充十进制结果格式化为普通十进制字符串、不使用科学计数法并去除小数末尾多余零；种子条目补充候选项含换行或回车时按行拆分、否则按逗号拆分并忽略空行；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `13ad742fef0c4d2482128d792334227e2e226656`。
- 运行方式：桌面端打开 URL 编解码选择解码，粘贴含非法 `%` 序列、坏 UTF-8 字节或加号的文本；在十进制工具查看计算结果的小数形式；随机选择工具分别粘贴多行候选项与逗号分隔候选项，观察拆分结果。
- 校验：本轮在云端环境静态核对 `convert.ts` `decodeUrl` 的非法百分号保留、`fatal:false` TextDecoder 替换字符分支与加号不转换逻辑，`decimal.ts` `formatDecimal` 的普通十进制输出与 `normalize` 尾零去除，`time.ts` `readCandidates` 的换行优先、否则逗号拆分与空白清理分支，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 桌面表格解析与数值汇总边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/core/text.ts` 的表格与数值汇总函数及 `docs/usage-boundaries.md` 后发现，既有文本边界覆盖了 UTF-8、JSON 缩进、词频与编号整数校验，但未记录双引号字段、转义引号、字段内换行、最小序列化引用、空行过滤、列定位报错，以及数值汇总的百分号后缀、无效项跳过和空数值报错；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐该解析边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”小节新增一条桌面表格与数值汇总解析边界说明，写明 CSV/TSV/管道表格的双引号字段规则、连续两个引号表示字面引号、序列化最小引用规则、未保留空行时过滤全空行、空表与列定位错误、数值条目首尾空白清理、末尾 `%` 去除、无效项与空数值报错；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `f46146ee5af8d3e6a333a46ad6bb05154b94f61e`。
- 运行方式：桌面端打开表格列提取或表格行筛选工具，填写含引号字段、字段内换行或空行的 CSV/TSV/管道文本；打开数值汇总工具填写带 `%` 的数值、无法解析内容或全部空条目，观察既有表单校验提示。
- 校验：本轮在云端环境静态核对 `text.ts` `parseTable` 引号与转义分支、`serializeTable` 最小引用规则、`extractTableColumns`/`filterTableRows` 空行过滤与 `resolveColumn` 报错分支、`summarizeNumbers` 的 `%` 后缀去除、无效项与空数值分支，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 命令面板匹配等级顺序与拼音覆盖边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/core/command-search.ts`、`desktop/src/core/search-pinyin.ts` 与 `docs/usage-boundaries.md` 后发现，既有条目记录了命令面板分组顺序、收藏/最近展示数量与容错匹配限制，但未记录各搜索字段的匹配等级先后、同等级的排序依据，以及拼音派生字段的覆盖范围；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐该检索边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”命令面板展示边界条目补充匹配等级顺序（同名精确、名称、关键词与别名、分类、描述、拼音、容错近似）、同等级按收藏/最近使用/注册表顺序排序、拼音字段仅覆盖内置静态拼音表内文案、查询规范化与拼音查询去空白规则；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `04cc8664551fced114070672342cec22e4b7532d`。
- 运行方式：桌面端打开命令面板输入工具名称、英文关键词、中文别名或近似拼写，观察命中工具的排列顺序；收藏与最近使用工具在同等级下排在普通工具之前。
- 校验：本轮在云端环境静态核对 `command-search.ts` 的字段等级 rank 0/1–7/8、`compareTools` 收藏→最近→注册表顺序排序、`addPinyinFields` 仅在拼音表命中时追加字段、`normalize` 与 compactQuery 去空白分支，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 颜色舍入与小写 HEX、单位四位小数及时间戳单位边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/convert.ts`、`desktop/src/tools/time.ts` 与 `docs/usage-boundaries.md` 后发现，既有颜色、单位与时间戳条目记录了分量区间、有限数字要求、日期范围与 Date 表示范围，但未记录输出 HEX 的大小写形式、颜色分量的银行家舍入规则、单位换算结果的四位小数格式，以及时间戳转日期支持秒与毫秒两种单位；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐该边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”桌面非整数条目补充输出 HEX 为小写六位、RGB/HSL 分量银行家舍入（小数恰为 0.5 时取偶数）、单位换算结果固定保留四位小数、时间戳转日期输入可选秒或毫秒单位；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `2c475f67852240ef597855253911cfd3ff41e65a`。
- 运行方式：桌面端打开颜色转换查看输出 HEX 大小写与分量取整；打开单位换算查看结果小数位数；打开时间戳转换选择秒或毫秒单位填写时间戳。
- 校验：本轮在云端环境静态核对 `convert.ts` `rgbToHex` 的小写十六进制拼接、`pythonRound` 银行家舍入分支、`runUnitConverter` 的 `toFixed(4)`，以及 `time.ts` `timestampFields` 的 seconds/milliseconds 单位选择与 `fromEpoch` 毫秒除以 1000 分支，并核对 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 账单分摊非负、姓名数量一致与百分比零值边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/number.ts` 的 `splitBill` 与 `percentage` 及 `docs/usage-boundaries.md` 后发现，既有桌面数值条目记录了分摊人数 1–1000 等数量上限，但未记录账单总额与小费非负、填写成员姓名时姓名数量须与人数一致，以及百分比变化率旧值、占比整体数值不能为 0；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐该边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”桌面数值条目补充账单总额与小费或服务费须为非负数、填写成员姓名时姓名数量须与人数一致，以及百分比新旧值变化率旧值不能为 0、部分占整体比例的整体数值不能为 0；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `3b9e5ebb188dfcdf4ecd959280eec2815c232b04`。
- 运行方式：桌面端打开账单分摊工具填写负总额或负小费、填写与人数不符的姓名数量；打开百分比计算选择新旧值变化率并将旧值填 0，或选择部分占整体并将整体数值填 0；表单按既有校验给出中文错误提示。
- 校验：本轮在云端环境静态核对 `number.ts` `splitBill` 的 `compareDecimal` 负值分支与姓名数量一致性校验、`percentage` 的旧值与整体数值零值分支，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 命令面板分组与侧栏列表数量边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/core/command-search.ts`、`desktop/src/ui/Sidebar.tsx` 与 `docs/usage-boundaries.md` 后发现，既有条目记录了命令面板容错匹配的查询与候选词限制、最近使用持久化上限，但未记录命令面板空查询与非空查询的分组顺序、空查询收藏/最近工具的展示数量，以及侧栏最近使用分组的展示上限；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐该展示边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”小节新增一条命令面板与侧栏列表展示边界说明，写明命令面板空查询先展示全局页面与动作、再展示最多 5 个收藏或最近使用工具，非空查询先展示匹配工具再展示页面与动作，侧栏最近使用分组最多展示 4 个工具，收藏分组与全部分类列表按注册表顺序展示且不另设数量上限；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `2425eabe91a421954998e80f935aff1728651a05`。
- 运行方式：桌面端打开命令面板查看空查询分组与收藏/最近工具条目，输入关键词查看匹配工具、页面与动作的排列顺序；侧栏展开查看最近使用分组条目数量。
- 校验：本轮在云端环境静态核对 `command-search.ts` 空查询 `slice(0, 5)` 与分组映射、`Sidebar.tsx` 最近使用 `slice(0, 4)` 分支，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 README 桌面单元测试命令引用补齐

- 本轮思考：复核仓库根 `README.md` 的桌面测试命令清单与 `desktop/` 实际测试文件后发现，README 只列出 `App.test.tsx`、`src/core/logic.test.ts` 与 `src/tools/all-tools.test.ts`，遗漏了桌面根目录的 `CommandPalette.test.tsx` 以及 `src/core/command-search.test.ts`、`src/core/fuzzy-match.test.ts` 三个既有单元测试文件；使用者无法从 README 直接看到完整可运行测试清单。本轮在不改动测试文件、桌面逻辑、页面与其他文档的前提下补齐命令引用。
- 改动：`README.md` 桌面工具箱测试命令块按文件位置补入 `nsh test CommandPalette.test.tsx`、`nsh test src/core/command-search.test.ts` 与 `nsh test src/core/fuzzy-match.test.ts`；测试源码、桌面逻辑、页面、命令行脚本与其他文档未改动；README 提交 `0d45436516e72553f19998d2ba17c77598d1c9c1`。
- 运行方式：`cd desktop` 后可按 `nsh test App.test.tsx`、`nsh test CommandPalette.test.tsx`、`nsh test src/core/logic.test.ts`、`nsh test src/core/command-search.test.ts`、`nsh test src/core/fuzzy-match.test.ts`、`nsh test src/tools/all-tools.test.ts` 逐项运行单元测试；e2e 视觉与 Python 集成巡测命令保持不变。
- 校验：本轮在云端环境静态核对 `desktop/` 目录下六个单元测试文件路径与 README 命令一一对应；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善 README 测试命令文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 命令行工具失败退出边界文档补齐

- 本轮思考：复核 `tools/` 各脚本错误分支与 `docs/usage-boundaries.md` 后发现，既有条目分散记录了文件不可读、参数越界与解析失败的退出行为，但未集中写明命令行工具在输入缺失、文件不可读、参数越界或格式非法时统一把错误输出到标准错误并以非零退出码结束；正常运行退出码为 0，不静默忽略非法输入。本轮在不改动脚本业务逻辑、测试、页面与 README 的前提下补齐该通用失败边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”小节新增一条命令行工具失败退出边界说明，覆盖缺省输入、文件不可读、参数越界与格式非法四类失败条件，以及错误走标准错误、非零退出码、正常退出码 0、不静默修正；脚本参数、输出文案、桌面源码、测试、页面与 README 未改动；边界文档提交 `2c75cf79ad17cbd195a0ec41e65d807b721ceb72`。
- 运行方式：正常输入示例见 `tools/README.md` 各小节；失败用例如 `python3 tools/line_dedupe.py`（缺省输入）、读取不存在文件或传入越界参数时，错误信息输出到标准错误并以非零退出码结束。
- 校验：本轮在云端环境静态核对各脚本 `read_text`/`read_source`/`load_items` 缺省输入报错、`OSError` 捕获、argparse 类型与范围校验分支，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 仓库检查脚本超时边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/repo.ts` 的 `runRepositoryScript` 与 `docs/usage-boundaries.md` 后发现，既有仓库条目记录了根目录绝对路径要求、只读检查、`python3` 依赖与解释器缺失回退，但未记录桌面端调用只读脚本的等待时限；使用者只能从源码推断 30 秒超时上限。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐该边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”仓库条目补充三项检查调用只读脚本时最长等待 30 秒，超时或脚本非零退出由桌面端转为中文错误提示；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `5ff5a9d5b335841ddbc34d50db83b0bc523feea4`。
- 运行方式：桌面端打开工具一致性检查、清理报告或开发记录汇总，填写仓库绝对路径后运行；脚本超时或退出码非零时表单显示中文错误提示。
- 校验：本轮在云端环境静态核对 `repo.ts` `runRepositoryScript` 的 `timeoutMs: 30_000`、脚本非零退出报错以及 `ENOENT` 与平台不可用提示分支，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 桌面端进制转换基数、字符与 BigInt 边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/number.ts` 的 `convertBase` 与 `docs/usage-boundaries.md` 后发现，既有数值边界覆盖了分摊人数、整数分析、UUID 数量、汇总条数与抽样数量上限，但进制转换支持的基数集合、各进制合法字符、正负号前缀，以及 BigInt 可处理超出 Number 安全整数范围整数这一点尚未集中记录；使用者只能从源码推断。本轮在不改动桌面逻辑、测试与命令行文档的前提下补齐该边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”桌面数值条目补充进制转换仅支持 2/8/10/16、数字字符须与源进制字母表匹配、允许前导正负号、使用 BigInt 可处理超出安全整数范围的整数，以及待转换数字为空时由表单校验报错；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `8ae74c047dbdcfe39b54b2f758d605932432a962`。
- 运行方式：桌面端打开进制转换工具，选择源进制与目标进制并填写待转换整数；字符与基数不匹配或数字为空时由表单校验给出中文错误提示。
- 校验：本轮在云端环境静态核对 `number.ts` `convertBase` 的 BASES 白名单、各进制正则校验、正负号前缀剥离与 BigInt 解析分支，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 浏览器勾选示例页面会话状态边界文档补齐

- 本轮思考：复核 `web/index.html`、`web/checklist.html`、`web/app.js` 与 `docs/usage-boundaries.md` 后发现，既有浏览器条目只覆盖 `tools/` 下两个离线 HTML 小工具，未记录首页与独立勾选页路线勾选示例中按钮完成状态与完成计数的会话内保留方式；共享脚本 `app.js` 未引用 localStorage 或 sessionStorage，勾选状态仅由页面 DOM 持有，使用者只能从源码推断。本轮在不改动页面脚本、交互与命令行文档的前提下补齐会话状态边界说明。
- 改动：`docs/usage-boundaries.md` 的“数据与凭证边界”小节浏览器条目补充路线勾选示例范围，以及勾选按钮完成状态与完成计数仅保存在当前浏览器页面会话、刷新后恢复初始状态、不写入本地持久存储；页面脚本、桌面源码、测试、README 与其他文档未改动；边界文档提交 `e45a95fe3aed918274504da82d25946298d02ad9`。
- 运行方式：浏览器打开 `web/index.html` 或 `web/checklist.html`，点击勾选按钮切换完成状态并查看完成计数后刷新页面，勾选状态与计数回到初始状态；页面不发起网络请求，也不把勾选状态写入本地持久存储。
- 校验：本轮在云端环境静态核对 `app.js` 仅通过 `done` 类与 `aria-pressed` 维护勾选状态、`refreshStatus` 按 DOM 计数，全程未引用 localStorage 或 sessionStorage，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善浏览器页面使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 十进制指数、随机种子、python3 依赖与容错检索边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/core/decimal.ts`、`desktop/src/tools/time.ts`、`desktop/src/tools/repo.ts`、`desktop/src/core/fuzzy-match.ts` 与 `docs/usage-boundaries.md` 后发现，既有桌面边界覆盖了安全整数、数量上限、颜色、单位、日期时间戳、文本编码与仓库只读要求，但十进制科学计数法指数范围、除法有效位数、随机种子格式、仓库检查对原生进程与 python3 的依赖，以及命令面板容错匹配的查询与候选词限制尚未集中记录；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐这些边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”小节新增一条桌面端数值、种子与检索边界说明，写明科学计数法指数绝对值不超过 1000、除法默认保留约 28 位有效数字且除数为 0 报错、种子留空走 Math.random 而整数种子复刻 Python MT19937、仓库检查依赖桌面原生进程与 PATH 上的 python3 且不可用时不影响其余工具、容错仅限 3–16 字符拉丁字母数字查询且候选词不超过 48 字符；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `e4b76f8c9ec39ce53d407095f926e9ca5e417c3a`。
- 运行方式：桌面端在账单分摊、百分比等十进制工具中输入科学计数法数值；随机选择工具留空或填写整数种子；打开仓库维护三项检查；在命令面板输入英文关键词与近似拼写，观察容错与无匹配行为。
- 校验：本轮在云端环境静态核对 `decimal.ts` 的指数 1000 上限、28 位有效数字除法与除数为 0 分支，`time.ts` 的 `createRandom` 种子正则与 PythonRandom 初始化，`repo.ts` 的 python3 缺失与平台不可用提示分支，`fuzzy-match.ts` 的查询 3–16 字符与候选词 48 字符限制，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 桌面端附件字节、秒表与会话状态内存边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/ui/ToolWorkspace.tsx`、`desktop/src/pages/Stopwatch.tsx`、`desktop/src/core/store.ts`、`desktop/src/ui/CommandPalette.tsx` 与 `docs/usage-boundaries.md` 后发现，既有桌面条目记录了表单草稿、收藏与最近使用的持久化上限，以及部分界面状态仅存内存，但未说明所选本地文件原始字节、秒表计时进度与计圈记录、命令面板查询词的会话内保留方式；使用者只能从源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐会话状态边界说明。
- 改动：`docs/usage-boundaries.md` 的“数据与凭证边界”小节桌面应用条目补充所选本地文件原始字节、离线秒表计时进度与计圈记录、命令面板查询词只保留在本次运行内存、不写入本地持久存储；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `5961e8629c0da1a7893b707d0eb4cdf2ad36dae4`。
- 运行方式：桌面端选择本地文件后运行工具、开始秒表并计圈，或在命令面板输入查询词；重启应用后这些附件字节、计时与计圈记录、面板查询词均不恢复。
- 校验：本轮在云端环境静态核对 `ToolWorkspace` 的 `attachments` 信号未进入 store 持久化、`Stopwatch` 的 `elapsed`/`running`/`laps` 为页面局部信号、`CommandPalette` 关闭即清空查询、`store.ts` 仅持久化 `favorites` 与 `recents`，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端持久化使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 浏览器离线页面会话状态边界文档补齐

- 本轮思考：复核 `tools/stopwatch.html`、`tools/unit-converter.html` 与 `docs/usage-boundaries.md` 后发现，既有浏览器条目只笼统写明页面状态保存在当前会话、刷新后不作为远程记录留存，但未区分离线 HTML 小工具中已输入文本、所选选项与计算结果的会话内保留方式；两个页面脚本均未使用 localStorage 或 sessionStorage，使用者只能从源码推断。本轮在不改动页面脚本、交互与命令行文档的前提下补齐会话状态边界说明。
- 改动：`docs/usage-boundaries.md` 的“数据与凭证边界”小节浏览器条目补充离线 HTML 小工具范围，以及已输入文本、所选选项与计算结果仅保存在当前页面会话、刷新后恢复初始状态；页面脚本、桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `e7113aa7cb4d439d2fb3fddfb4c8e67446bea160`。
- 运行方式：浏览器打开任一离线 HTML 小工具并填写输入、查看结果后刷新页面，表单与结果回到初始状态；页面不发起网络请求，也不把输入内容写入本地持久存储。
- 校验：本轮在云端环境静态核对两个 HTML 页面脚本未引用 localStorage 或 sessionStorage，秒表与换算结果仅由页面 DOM 持有，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善浏览器页面使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-18 桌面端收藏与最近使用持久化边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/core/store.ts` 与 `docs/usage-boundaries.md` 后发现，既有桌面边界说明只写明表单草稿保留在本次运行内存、收藏与最近使用保存工具 id，但未记录最近使用列表的数量上限、哪些界面状态仅保留在本次运行内存，以及本地存储读写失败时的回退行为；使用者只能从 store 源码推断。本轮在不改动桌面逻辑、测试、页面与命令行文档的前提下补齐持久化边界说明。
- 改动：`docs/usage-boundaries.md` 的“数据与凭证边界”小节桌面应用条目补充最近使用最多保留 8 个工具 id、当前选中工具、侧栏收起状态与侧栏搜索词仅存本次运行内存、本地存储读取或写入失败时回退为空列表且不阻断工具使用；桌面源码、测试、页面、README 与其他文档未改动；边界文档提交 `b65fc9e6795eb98c4e4a2ec56a94c55a44cfd543`。
- 运行方式：桌面端启动后收藏工具与最近使用通过本地 Storage 持久化；切换工具、收起侧栏、修改搜索词和填写表单草稿均只保留在本次运行中，重启应用后不恢复这些界面状态。
- 校验：本轮在云端环境静态核对 `store.ts` 的 `selectTool` 最近使用 `slice(0, 8)`、`toggleFavorite`、`hydrateStore` 与 `persist` 失败回退分支，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端持久化使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 桌面端文本、编码与仓库工具输入边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/text.ts`、`convert.ts`、`repo.ts` 与 `docs/usage-boundaries.md` 后发现，既有桌面边界说明已覆盖安全整数、数量上限、颜色、单位、日期与时间戳，但文本/文件 UTF-8 解码、JSON 缩进取值、Base64 与 URL 编码格式、摘要算法选择以及仓库检查根目录只读要求尚未集中记录。本轮在不改动桌面逻辑、测试与命令行文档的前提下补齐跨端使用边界。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”小节新增一条桌面端文本、编码与仓库工具边界说明，写明文本与文件按严格 UTF-8 解码、JSON 缩进只能取 0/2/4、Base64 字母表与填充及 UTF-8 解码要求、URL 保留字符规则、摘要支持 SHA-256/SHA-1/MD5 且文件须先选择本地文件、仓库根目录须为绝对路径且检查只读；桌面源码、测试、页面与其他文档未改动；边界文档提交 `d6c9a85bd35ef56f5e71be5c8ad89df04a28a605`。
- 运行方式：桌面端启动后在文本、编码转换与仓库维护工具中填写对应字段；非法编码、非 UTF-8 文件或非绝对路径由表单校验分支给出中文错误提示。
- 校验：本轮在云端环境静态核对 `text.ts` 的 `sourceText`、`runJson`、`convert.ts` 的 Base64/URL/摘要分支与 `repo.ts` 的根目录校验逻辑，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 命令行工具缺省输入报错条件 README 边界补齐

- 本轮思考：复核 `tools/` 下各脚本的 `read_text`、`read_source`、`read_input` 与 `load_items` 分支及 `tools/README.md` 小节后发现，多数文本、表格、编码与随机选择工具的 README 只记录了文件不可读边界，未写明命令行文本（或位置参数）与 `--file` 两种输入方式都缺省时脚本会报错退出；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 为随机选择、词频统计、Base64、文本大小写转换（两个脚本）、文本反转、文本重复、JSON 格式化、行去重、URL 编解码、HTML 实体转义、行排序、行换行、行编号、字面量替换、行过滤、空白规范化、表格列提取、表格行筛选、数值汇总、Unicode 字符信息、行合并、行拆分与行统计小节补充缺省输入报错条件；脚本参数、输出文案、页面与其他文档未改动；README 提交 `59b03039bf13b7b1c0acaaa01cf2742d234106ee`。
- 运行方式：正常输入示例见各小节；缺省用例：`python3 tools/line_dedupe.py`（未提供 `--text` 与 `--file`）以退出码 1 报错。
- 校验：本轮在云端环境静态核对各脚本缺省输入报错分支与 README 对应小节；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 桌面端颜色、单位、日期与时间戳数值边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/convert.ts`、`desktop/src/tools/time.ts` 与 `docs/usage-boundaries.md` 后发现，既有桌面边界说明只覆盖安全整数与数量上限；颜色分量区间、单位换算有限数字要求、公历日期范围和时间戳 Date 表示范围尚未集中记录。本轮在不改动桌面逻辑、测试与命令行文档的前提下补齐跨端使用边界。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”小节新增一条桌面端非整数数值边界说明，写明 RGB 通道 0–255、HSL 色相 0–360 且饱和度与亮度 0–100、HEX 六位十六进制、单位换算输入与结果均为有限数字、日期范围 0001-01-01 至 9999-12-31、时间戳处于 JavaScript Date 可表示范围；桌面源码、测试、页面与其他文档未改动；边界文档提交 `5c4fb79f0dd2cfbb848beb65d8813fdb47e1b5ef`。
- 运行方式：桌面端启动后在颜色转换、单位换算、日期计算与时间戳转换工具中填写对应字段；越界或非有限值由表单校验分支给出中文错误提示。
- 校验：本轮在云端环境静态核对 `convert.ts` 的 `boundedNumber`、`unitValue`、`runUnitConverter` 分支与 `time.ts` 的 `civilDate`、`addDays`、`fromEpoch` 校验逻辑，以及 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 浏览器离线页面输入校验与按钮状态边界 README 补齐

- 本轮思考：复核 `tools/unit-converter.html`、`tools/stopwatch.html` 与 `tools/README.md` 后发现，命令行工具小节此前已集中记录参数取值范围与失败退出行为，但两个浏览器离线页面小节只写了运行方式、功能与离线说明，未记录输入校验提示、结果格式、按钮禁用状态与会话内状态保留方式；使用者只能从页面脚本推断。本轮在不改动页面脚本、交互与其他文档的前提下补齐 README 边界说明。
- 改动：`tools/README.md` 单位换算器小节补充空值或非有限数字提示、结果保留四位小数、切换类别重置单位与结果；离线秒表小节补充未开始计时前计圈与重置按钮禁用、最新一圈排在最前、计时与计圈状态仅保存在当前浏览器页面会话、刷新后恢复初始状态；页面脚本、参数、输出文案与其他文档未改动。文档提交 `1af7bf612955e9e6dd3c417d355b10b3db31f9d1`。
- 运行方式：浏览器直接打开 `tools/unit-converter.html` 或 `tools/stopwatch.html`；换算输入空值或非法数字时页面提示“请输入有效数值”。
- 校验：本轮在云端环境静态核对两个 HTML 页面脚本的输入校验分支、按钮禁用状态与结果格式，以及 README 对应小节；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善浏览器页面使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 桌面端数值取值边界文档补齐

- 本轮思考：复核桌面端 `desktop/src/tools/` 各工具与 `docs/usage-boundaries.md` 后发现，既有边界说明面向命令行工具，桌面表单中的整数安全要求与各数量上限（分摊人数、整数分析输入上限、UUID 数量、汇总条数、抽样数量）此前没有集中记录；桌面应用没有逐工具 README，使用者只能从源码或报错提示推断。本轮在不改动桌面逻辑、测试与命令行文档的前提下补齐跨端使用边界说明。
- 改动：`docs/usage-boundaries.md` 的“输入与输出限制”小节新增一条桌面端数值边界说明，写明整数字段须为 JavaScript 安全整数，以及账单分摊人数 1–1000、整数分析输入 A 上限 10¹²、GCD/LCM 的整数 B 限于安全整数上限、UUID 数量 1–100、开发记录汇总条数 1–50、抽样数量至少为 1 且不超过候选项数量；桌面源码、测试、页面与其他文档未改动；边界文档提交 `aef4bddc69b2ac393d7a3a39d448acc54c60d128`。
- 运行方式：桌面端通过 `nsh run --target macos`（或 linux/windows）启动后，在账单分摊、整数分析、UUID 生成、开发记录汇总与随机选择工具中填写对应数量字段；整数边界由 `desktop/src/core/inputs.ts` 的 `integerField` 统一校验。
- 校验：本轮在云端环境静态核对 `number.ts`、`convert.ts`、`time.ts`、`repo.ts` 与 `inputs.ts` 的取值范围校验分支和 usage-boundaries 新增描述；本地无仓库克隆副本，未运行 `nsh check`、`nsh test`、`check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善桌面端使用边界文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 文本统计工具输入方式冲突 README 边界补齐

- 本轮思考：复核 `tools/text_stats.py` 参数解析与 `tools/README.md` 小节后发现，脚本对位置参数文本与 `--file` 同时提供的冲突输入会调用 `parser.error` 报错退出，但 README 边界说明此前只记录文件读取失败条件，未写明两种输入方式不能并存。本轮在不改动脚本逻辑、参数与输出文案的前提下补齐文档说明。
- 改动：`tools/README.md` 文本统计小节边界说明补充位置参数文本与 `--file` 不能同时提供、输入方式冲突时由 argparse 报错退出；脚本业务逻辑、页面与其他文档未改动；README 提交 `36a91951bd83042b4ed7cbe36a961e5cba5ba503`。
- 运行方式：`python3 tools/text_stats.py "Hello doubao"`；`python3 tools/text_stats.py --file tools/README.md`；冲突用例：`python3 tools/text_stats.py "Hello" --file tools/README.md`。
- 校验：本轮在云端环境静态核对源码参数校验分支与 README 对应小节；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 示例输入数据文件 README 说明补齐

- 本轮思考：复核 `tools/README.md` 与仓库示例文件后发现，`sample.csv` 与 `sample.json` 已被多个命令行示例引用，但 README 没有集中说明两份示例数据的字段、用途与可替代输入方式；使用者只能从表格、JSON 命令行文中推断。本轮在不改动脚本、页面与示例数据的前提下补齐文档说明。
- 改动：`tools/README.md` 末尾新增“示例输入数据”小节，分别说明 `sample.csv` 的表头与三行人员记录、`sample.json` 的对象字段，以及两份文件作为本地文件输入示例、可被命令行 `--text` 等价替代；脚本业务逻辑、参数、输出文案、页面与其他文档未改动。
- 运行方式：`python3 tools/table_columns.py --file tools/sample.csv --header --columns name,city`；`python3 tools/json_formatter.py format --file tools/sample.json --indent 2`。
- 校验：本轮在云端环境静态核对 README 小节与示例文件内容；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档示例数据，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 开发汇总工具 --limit 参数下限校验补齐

- 本轮思考：复核 `tools/dev_summary.py` 源码与 `tools/README.md` 小节后发现，README 已注明 `--limit` 须为大于 0 的整数，但脚本解析参数后未对取值做下限校验；传入 0 或负数时只会得到空的变更记录列表，不会报错退出。本轮在不改动报告统计逻辑、输出格式与其他参数的前提下补齐下限校验，使脚本实际行为与文档边界一致。
- 改动：`tools/dev_summary.py` 在解析命令行参数后增加 `--limit < 1` 校验，非法取值输出错误信息并以退出码 1 结束；补充 `sys` 模块导入；文件清单收集、分类统计、最近变更记录解析与 `--json` 输出逻辑、README 小节、页面与其他脚本未改动。
- 运行方式：`python3 tools/dev_summary.py --limit 2 --json`；非法取值用例：`python3 tools/dev_summary.py --limit 0`。
- 校验：本轮在云端环境静态核对源码校验分支与 README 对应小节；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅补齐命令行参数下限校验，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 Base64、JSON、替换、换行与表格工具 README 参数边界补齐

- 本轮思考：复核脚本源码与 `tools/README.md` 小节后发现，Base64、JSON 格式化、字面量替换、换行与两个表格工具的小节此前只记录了文件读取失败边界，未写明脚本内部已校验的解码/解析失败、参数取值范围、空查找条件与空表报错条件。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐命令行文档边界，使 README 与脚本实际校验和退出行为对应完整。
- 改动：`tools/README.md` 的 Base64 小节补充非法 Base64 与非 UTF-8 解码结果退出码说明；JSON 小节补充 JSON 语法解析失败退出码说明；字面量替换小节补充 `--find` 不能为空、`--max` 不能小于 0（0 为替换全部）；换行小节补充 `--indent` 缩进长度不能达到或超过行宽；表格列提取与表格行筛选小节补充列选择非空、表头列名存在、非表头列号须为从 1 开始的正整数、空表与数值不可解析报错说明；脚本参数、输出文案、页面与其他文档未改动。
- 运行方式：`python3 tools/base64_codec.py decode SGVsbG8gZG91YmFv`；`python3 tools/json_formatter.py validate --text '{"a":1}'`；`python3 tools/text_replace.py --text "apple apple" --find apple --replace banana`；`python3 tools/line_wrap.py --text "long text here" --width 30`；`python3 tools/table_columns.py --file tools/sample.csv --header --columns name,city`；`python3 tools/table_row_filter.py --file tools/sample.csv --header --column age --operator gte --value 25`。
- 校验：本轮在云端环境静态核对源码校验分支与 README 对应小节；本地无仓库克隆副本，未运行 `check_tools.py`、`cleanup_report.py` 与 `py_compile`。历史基线为 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 随机选择、词频、重复、换行、编号与数值汇总工具 README 参数边界补齐

- 本轮思考：上一轮已为账单分摊、进制转换、百分比、整数分析与摘要工具补齐参数取值范围说明；本轮复核其余命令行脚本，发现 `choice_picker.py`、`word_frequency.py`、`text_repeat.py`、`line_wrap.py`、`line_number.py`、`number_stats.py` 的 README 小节只记录了文件读取失败边界，未写明脚本内部已校验的数值参数范围（抽样数量、展示条数、最小片段长度、重复次数、换行宽度、起始编号、编号列宽度与空输入报错条件）。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐命令行文档边界，使 README 与脚本实际校验和退出行为对应完整。
- 改动：`tools/README.md` 随机选择小节补充 `sample` 的 `--count` 须大于 0 且不超过候选项数量；词频统计小节补充 `--top` 须大于 0、`--min-length` 不能小于 0；文本重复小节补充 `--count` 须大于 0；文本行换行小节补充 `--width` 须大于 0；文本行编号小节补充 `--start` 须大于或等于 1、`--width` 编号列宽度不能小于 0；数值汇总小节补充输入为空或无法解析出任何数值时以退出码 1 报错；脚本参数、输出文案、页面与其他文档未改动。
- 运行方式：`python3 tools/choice_picker.py sample --items 一,二,三,四 --count 2 --seed 42`；`python3 tools/word_frequency.py "apple banana apple" --top 3 --min-length 1`；`python3 tools/text_repeat.py text --text "ab" --count 2`；`python3 tools/line_wrap.py --text "long text here" --width 30`；`python3 tools/line_number.py --file tools/README.md --start 10`；`python3 tools/number_stats.py --file tools/sample.csv --skip-invalid`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；六个脚本 `py_compile` 通过；抽样数量为 0 或超过候选项数量、`--top` 为 0、`--min-length` 为负、重复次数为 0、换行宽度为 0、起始编号为 0、编号列宽度为负与空数值输入用例均按脚本既有行为以退出码 1 报错；`git diff --check` 通过。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 账单分摊、进制转换、百分比、整数分析与摘要工具 README 边界说明补齐

- 本轮思考：此前多数带文件输入或数值校验的工具小节已写明失败边界，但 `amount-splitter.py`、`number_base_converter.py`、`percent_calculator.py`、`number_inspector.py`、`hash_digest.py` 五个小节仍只列出命令示例与依赖说明，未记录参数取值范围、零值禁止条件与文件读取失败行为。本轮在不改动脚本业务逻辑的前提下补齐命令行文档边界，使 README 与脚本实际校验和退出行为对应完整。
- 改动：`tools/README.md` 账单分摊小节补充总额/小费非负、人数至少为 1、姓名数量须与人数一致的边界；进制转换小节补充基数别名与数字字符匹配要求；百分比小节补充十进制数字可解析、变化率旧值与占比整体值不能为 0 的边界；整数分析小节补充三个子命令输入均须为大于 0 的整数；摘要计算小节补充文件不存在、非普通文件或不可读时退出码 1 的边界；脚本参数、输出文案、页面与其他文档未改动。
- 运行方式：`python3 tools/amount-splitter.py --total 128.60 --people 4`；`python3 tools/number_base_converter.py 1010 --from binary --to decimal`；`python3 tools/percent_calculator.py ratio --part 12 --whole 48`；`python3 tools/number_inspector.py lcm 12 18`；`python3 tools/hash_digest.py file tools/README.md --algorithm sha256`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；五个脚本 `py_compile` 通过；非法基数/非法字符、零值参数、非正整数与缺失文件用例均按脚本既有行为以非零退出码报错。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 颜色转换、日期计算与 UUID 工具文档边界补齐

- 本轮思考：`color_converter.py`、`date_calculator.py`、`uuid_generator.py` 的 README 小节此前只列出命令示例与依赖说明，未写明输入取值范围、格式要求与失败退出码；本轮在不改动脚本业务逻辑的前提下补齐命令行文档边界说明，使示例与实际参数行为对应完整。
- 改动：`tools/README.md` 颜色转换小节补充 RGB/HSL 通道区间、HEX 格式要求与越界报错退出码；日期计算小节补充日期格式、生日晚于参考日期与偏移天数非整数的失败边界；UUID 生成小节补充 `--count` 1 到 100 的取值范围与越界退出码；脚本参数、输出文案、页面与其他文档未改动。
- 运行方式：`python3 tools/color_converter.py hsl --h 261 --s 70 --l 58`；`python3 tools/date_calculator.py age 2024-02-29 --today 2026-12-10`；`python3 tools/uuid_generator.py --count 2 --uppercase --no-hyphens`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；三个脚本 `py_compile` 通过；颜色越界、生日晚于参考日期与 `--count` 越界用例均以退出码 1 报错。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 文本统计与行统计工具 README 文件读取边界说明补齐

- 本轮思考：`text_stats.py` 与 `text_count.py` 源码已在文件读取失败时捕获 `OSError` 并以退出码 1 结束，但 `tools/README.md` 对应小节此前未写明该失败边界；其余带 `--file` 输入的工具小节均已有“边界说明”。补齐两条一致的边界描述，可让命令行文档与实际退出行为对应完整。
- 改动：`tools/README.md` 在文本统计小节与文本行统计小节各补一条“文件不存在或不可读时输出错误信息，并以退出码 1 结束”；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/text_stats.py --file tools/README.md`；`python3 tools/text_count.py --file tools/README.md --trim`；缺失文件用例：`python3 tools/text_stats.py --file tools/nope.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`text_stats.py`、`text_count.py` 编译通过；缺失文件用例以退出码 1 报错。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 时间戳转换与开发汇总工具 README 边界说明补齐

- 本轮思考：`timestamp_converter.py` 与 `dev_summary.py` 的 README 小节此前只列出命令示例、报告内容与依赖说明，未写明输入取值范围、格式要求与缺失资源时的行为；本轮在不改动脚本业务逻辑的前提下补齐命令行文档边界，使示例与实际校验和退出行为对应完整。
- 改动：`tools/README.md` 时间戳转换小节补充时间戳须为可解析数字、超出可表示范围退出码 1、日期格式与无时区按本地时区解析的边界；开发记录汇总小节补充 `--limit` 须为大于 0 的整数，以及根目录、`tools/`、`web/` 或 changelog 缺失时跳过对应统计且不报错退出；脚本参数、输出文案、页面与其他文档未改动。
- 运行方式：`python3 tools/timestamp_converter.py from-time 1796917404`；`python3 tools/timestamp_converter.py to-time 2026-12-11 --utc`；`python3 tools/dev_summary.py --limit 2 --json`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；时间戳脚本 `py_compile` 通过；越界时间戳以退出码 1 报错，非法日期格式以非零退出码结束；`dev_summary.py` 正常输出且 `--limit 0` 不报错退出。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

# 提交记录

## 2026-12-17 桌面整数分析工具 LCM 乘法顺序对齐优化

- 本轮思考：CLI `number_inspector.py` 上一轮已将最小公倍数计算调整为先除以公约数再乘另一数；桌面端 `desktop/src/tools/number.ts` 的 LCM 仍是 `(a * b) / gcd(a, b)`。BigInt 虽无 Number 溢出问题，但先做公约数除法可保持两端计算顺序一致，并降低中间乘积规模。
- 改动：`desktop/src/tools/number.ts` 的 LCM 输出由 `(a * b) / gcd(a, b)` 调整为 `(a / common) * b`，GCD 结果、表单字段、示例与其他工具逻辑未改动。
- 运行方式：桌面端通过整数分析工具选择最小公倍数模式，输入 A=12、B=18；大整数对照：A=1000000007、B=999999937。
- 校验：BigInt 用例下两种顺序结果一致（普通 36；大整数 999999943999999559）；仓库既有 `tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 页面本地链接可解析，`cleanup_report.py` 检查 42 个候选文件、失效链接 0；本轮未在本地运行桌面 TypeScript 测试，未声称通过。
- 提交说明：仅对齐桌面端脚本内部 LCM 计算顺序，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 整数分析工具 LCM 乘法顺序优化

- 本轮思考：`number_inspector.py` 的 `lcm` 子命令先计算 `a * b` 再除以最大公约数；两个较大的整数相乘会先放大中间结果，改为先除以公约数再乘另一数，可在保持相同数学结果的同时降低中间乘积规模。
- 改动：`tools/number_inspector.py` 最小公倍数输出由 `args.a * args.b // common` 调整为 `args.a // common * args.b`；命令行参数、输出文案、README 示例与页面均未改动。
- 运行方式：`python3 tools/number_inspector.py lcm 12 18`；大整数用例：`python3 tools/number_inspector.py lcm 1000000007 999999937`。
- 校验：`python3 -m py_compile tools/number_inspector.py` 通过；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；普通与大整数 LCM 结果一致；`git diff --check` 通过。
- 提交说明：仅优化脚本内部计算顺序，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 文本与表格工具文件读取错误处理批量补齐

- 本轮思考：此前 `text_case.py`、`text_case_convert.py`、`text_count.py` 已对本地文件读取的 `OSError` 做捕获并以退出码 1 结束；其余带 `--file` 输入的文本、表格与随机选择脚本读取文件时会直接抛出未处理回溯，README 也未说明该失败边界。本轮沿用既有模式，为这一批脚本补齐错误处理，并在命令行文档中注明退出码行为。
- 改动：`tools/` 下 `line_sort.py`、`line_wrap.py`、`line_number.py`、`text_replace.py`、`line_filter.py`、`text_normalize.py`、`text_join.py`、`text_split.py`、`text_reverse.py`、`text_repeat.py`、`table_columns.py`、`table_row_filter.py`、`number_stats.py`、`choice_picker.py`、`char_inspector.py`、`word_frequency.py`、`html_escape.py`、`url_codec.py`、`line_dedupe.py`、`json_formatter.py` 在文件读取失败时输出错误信息并以退出码 1 结束；`tools/base64_codec.py` 将文件读取 `OSError` 纳入既有异常捕获；`tools/README.md` 在对应工具小节补充文件不可读边界说明；页面与其他脚本未改动。
- 运行方式：`python3 tools/line_sort.py --file tools/README.md --unique`；`python3 tools/choice_picker.py pick --file tools/sample.csv --seed 42`；`python3 tools/base64_codec.py encode --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；Python 编译通过；缺失文件用例下各脚本均以退出码 1 报错；`git diff --check` 通过。
- 提交说明：仅完善脚本错误处理与命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 大小写转换工具文件读取错误处理补充

- 本轮思考：`text_case.py` 与 `text_case_convert.py` 读取本地文件时此前未捕获 `OSError`，文件不存在或不可理会直接抛出未处理回溯；README 也未说明该失败边界。补齐错误处理并在文档中注明退出码，可与上一轮 `text_count.py` 的错误处理方式保持一致。
- 改动：`tools/text_case.py`、`tools/text_case_convert.py` 在文件读取失败时输出错误信息并以退出码 1 结束；`tools/README.md` 在两个大小写工具小节各补一条文件不可读边界说明；页面与其他文档未改动。
- 运行方式：`python3 tools/text_case.py upper --file tools/README.md`；`python3 tools/text_case_convert.py upper --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；Python 编译、两条大小写 CLI 示例、缺失文件退出码与 `git diff --check` 通过。
- 提交说明：仅完善脚本错误处理与命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 文本行统计工具文件读取错误处理与示例补充

- 本轮思考：`text_count.py` 此前读取本地文件时未捕获 `OSError`，文件不存在或不可读时会直接抛出未处理异常；同时 README 多行文本示例使用普通双引号，Shell 下换行不会被解释为换行。补齐错误处理并改用 ANSI-C 引用写法，可让示例与实际行为一致。
- 改动：`tools/text_count.py` 在文件读取失败时输出错误信息并以退出码 1 结束；`tools/README.md` 更新多行示例引用写法与文件读取失败的边界说明；页面与其他文档未改动。
- 运行方式：`python3 tools/text_count.py --text $'apple\n\nbanana'`；`python3 tools/text_count.py --file tools/README.md --trim`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；Python 编译、文本行统计 CLI 示例、缺失文件退出码与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 清理报告根目录参数文档补充

- 本轮思考：`cleanup_report.py` 支持 `--root` 指定仓库根目录，README 此前只说明默认按脚本位置推断；补齐参数说明，可与其他检查脚本的根目录用法对应。
- 改动：更新 `tools/README.md` 中清理报告工具的选项说明；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/cleanup_report.py --root .`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；Python 编译、清理报告 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档选项说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 文本大小写工具文件输入示例补充

- 本轮思考：`text_case.py` 已支持 `--file` 读取本地 UTF-8 文件，但 README 此前只列出命令行文本示例；补齐文件输入命令，可让两种输入方式的用法对应完整。
- 改动：更新 `tools/README.md` 中文本大小写转换工具的文件输入示例；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/text_case.py upper --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；Python 编译、大小写 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档示例，不删除文件，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 随机选择与 JSON 工具文件输入文档补充

- 本轮思考：`choice_picker.py` 与 `json_formatter.py` 均支持本地文件输入，但 README 此前只给出命令行文本示例；补齐文件输入示例，并说明 `json_formatter.py` 的 `--indent` 缩进取值，可让两种输入方式的用法对应完整。
- 改动：更新 `tools/README.md` 中随机选择与 JSON 格式化工具的示例和选项说明；新增 `tools/sample.json` 作为 JSON 文件输入示例数据；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/choice_picker.py pick --file tools/sample.csv --seed 42`；`python3 tools/json_formatter.py format --file tools/sample.json --indent 4`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；Python 编译、两条 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档示例与示例数据，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 数值汇总工具选项文档补充

- 本轮思考：`number_stats.py` 支持 `--delimiter`、`--skip-invalid` 与 `--json`，README 示例已展示这些参数，但选项说明此前只列出统计内容；补齐参数含义与分隔符取值，可避免使用者不清楚非数值内容的处理方式。
- 改动：更新 `tools/README.md` 中数值汇总工具的选项说明；脚本业务逻辑未改动。
- 运行方式：`python3 tools/number_stats.py --text "10;20;30" --delimiter semicolon --json`；`python3 tools/number_stats.py --file tools/sample.csv --skip-invalid`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接、42 个候选文件、失效链接 0；Python 编译、数值汇总 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档选项说明，不删除文件，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 表格工具分隔符选项文档补充

- 本轮思考：`table_columns.py` 与 `table_row_filter.py` 均支持 `--delimiter` 选择逗号、制表符或管道分隔符，README 的选项说明此前遗漏该参数；补齐后可与现有管道分隔示例对应，避免使用者误以为只能通过示例中的写法指定分隔符。
- 改动：更新 `tools/README.md` 中表格列提取与表格行筛选工具的选项说明；脚本业务逻辑未改动。
- 运行方式：`python3 tools/table_columns.py --text "name|age
Alice|30" --delimiter pipe --header --columns name`；`python3 tools/table_row_filter.py --text "name|age
Alice|30
Bob|22" --delimiter pipe --header --column name --operator contains --value ob`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；Python 编译、表格 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档选项说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 Unicode 组合字符文档示例补充

- 本轮思考：`char_inspector.py` 按 Unicode 码位逐个输出字符，README 此前只展示普通字母、空格与汉字；补充组合字符示例，可说明基础字符与组合重音符号会分别列出码位，避免把显示成一个字形的序列误读为单个字符。
- 改动：更新 `tools/README.md` 中 Unicode 字符工具的示例与输出边界说明；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/char_inspector.py --text "é"`；文件输入：`python3 tools/char_inspector.py --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；Python 编译、组合字符 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅完善命令行文档示例，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 HTML 还原文件示例补充

- 本轮思考：`html_escape.py` 已支持 `escape` 与 `unescape` 两种模式，但 README 只给出了文件转义示例；补充文件还原示例，可让两种模式的本地文件用法对应完整。
- 改动：更新 `tools/README.md` 中 HTML 实体工具的文件输入说明；脚本业务逻辑、页面与其他文档未改动。
- 运行方式：`python3 tools/html_escape.py escape --file tools/README.md`；`python3 tools/html_escape.py unescape --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；Python 编译、HTML 转义与还原 CLI 示例、空白检查通过。
- 提交说明：仅完善命令行文档示例，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 工具选项文档补充

- 本轮思考：`text_join.py` 与 `text_split.py` 的文件示例均使用 `--literal-separator`；在 README 选项说明中补齐该参数，可明确字面量分隔符会覆盖 `--separator-name` 选择的内置分隔符。
- 改动：更新 `tools/README.md` 中文本行合并与文本拆分工具的选项说明；脚本业务逻辑未改动。
- 运行方式：`python3 tools/text_join.py --text "apple
banana" --literal-separator " | "`；`python3 tools/text_split.py --text "apple|banana" --literal-separator "|"`。
- 提交说明：仅完善本地命令行文档，不删除文件，不发起网络请求，不写入密钥或凭证。

## 2026-12-16 历史文档恢复

- 本轮思考：此前文件写入误将本地绝对路径作为正文，导致 `tools/README.md` 与 `docs/changelog.md` 远程内容退化为路径字符串；本轮先恢复文档可读性，并核对脚本与 Web 文件未受影响。
- 改动：README 已在提交 `a6f51f8575b4991e945944c60ae5cbc96941c3f1` 恢复；本文件恢复标题、近期变更记录与本轮校验说明。本次恢复前的早期历史可通过提交 `03243f973bddce1c0cf0762b536366d4bae17cdb` 及其父提交链查看。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；Python 编译、拆分 CLI 示例与 `git diff --check` 通过。
- 提交说明：仅恢复并完善文档，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。
