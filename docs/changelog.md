## 2026-12-29 日期偏移天数默认值 CLI-桌面差异文档补齐

- 本轮思考：复核 `tools/date_calculator.py` 的 `add` 子命令与 `desktop/src/tools/time.ts` 的 `date-calculator` 字段后确认，CLI `days` 为必需位置参数、无默认值；桌面 `days` 字段 `defaultValue` 为 `14`。既有 `docs/usage-boundaries.md` 日期计算条目只记录范围校验与错误呈现差异，未记录这一偏移天数默认值口径差异。本轮仅补充边界对照文档，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 日期计算差异 bullet 内补入偏移天数默认值两边不同的说明；其余边界规则正文保持原样。
- 运行方式：本轮未新增命令、参数或页面入口；浏览器打开 `web/index.html` 即可查看既有离线页面。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅完善文档边界对照，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-29 CLI-only 文本拆分脚本桌面覆盖清单补齐

- 本轮思考：复核桌面注册表工具 id（`text.ts`、`number.ts`、`convert.ts`、`time.ts`、`repo.ts`）后确认，`text_split.py` 与 `text_join.py` 一样在桌面端无对应表单工具；既有 `docs/usage-boundaries.md` 覆盖差异 bullet 只列出 `char_inspector.py`、`html_escape.py`、`text_join.py`、`text_repeat.py`、`text_reverse.py`，遗漏 `text_split.py`，而 JSON 输出 bullet 又单独引用了该脚本，覆盖清单前后不一致。本轮仅把 `text_split.py` 补入覆盖清单，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 覆盖差异 bullet 在 `text_join.py` 后补入 `text_split.py`（多行文本按命名或字面量分隔符拆分条目）；其余边界规则正文保持原样。
- 运行方式：本轮未新增命令、参数或页面入口；浏览器打开 `web/index.html` 即可查看既有离线页面。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅完善文档边界对照，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-29 URL 编解码 README urllib.parse 导入符号清单补齐

- 本轮思考：AST 解析 `tools/url_codec.py` 实际导入为 `from urllib.parse import quote, unquote`；既有 README URL 小节依赖行只写 `urllib.parse`，未列明导入符号，与其余标准库小节“模块（符号清单）”写法（如 `decimal`（Decimal、InvalidOperation）、`typing`（Sequence）、`datetime`（date、timedelta））不一致。本轮仅对齐该依赖行措辞，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` URL 百分号编解码小节依赖说明将 `urllib.parse` 补注为 `urllib.parse`（quote、unquote）；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/url_codec.py encode "中文 空格"`；本轮未新增命令、参数或页面入口。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅完善命令行文档依赖清单措辞，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-29 随机选择抽样数量默认值 CLI-桌面差异文档补齐

- 本轮思考：复核 `tools/choice_picker.py` 的 `sample` 子命令与 `desktop/src/tools/time.ts` 的 `choice-picker` 字段后确认，CLI `--count` 为 `required=True`、无默认值；桌面切换到 `sample`（抽样）方式时数量字段 `defaultValue: "2"`。既有 `docs/usage-boundaries.md` 随机选择条目只记录候选项拆分规则与种子、数量校验退出码，未记录这一抽样数量默认值口径差异。本轮仅补充边界对照文档，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 随机选择差异 bullet 内补入抽样数量默认值两边不同的说明；其余边界规则正文保持原样。
- 运行方式：本轮未新增命令、参数或脚本入口；浏览器打开 `web/index.html` 即可查看既有离线页面。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅完善文档边界对照，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-29 日期偏移范围校验 CLI-桌面差异文档补齐

- 本轮思考：复核 `tools/date_calculator.py` 的 `add_days`、`calculate_age` 与 `desktop/src/tools/time.ts` 的 `addDays`、`calculateAge` 后确认，CLI `add` 子命令依赖 Python `datetime` 可表示范围，越界抛出未捕获的 `OverflowError`、标准错误附带回溯并以退出码 1 结束；桌面 `date-calculator` 先按日期序号校验结果落在 0001-01-01 至 9999-12-31，越界给出中文错误提示；生日晚于参考日期两边均报错，CLI 以退出码 1 结束，桌面端返回中文提示。既有 `docs/usage-boundaries.md` 只在桌面边界小节描述公历日期范围，未记录 CLI-桌面在校验时机与错误呈现上的对照。本轮仅补充边界对照文档，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 随机选择差异条目后新增日期计算范围校验差异 bullet；其余边界规则正文保持原样。
- 运行方式：本轮未新增命令、参数或脚本入口；浏览器打开 `web/index.html` 即可查看既有离线页面。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅完善文档边界对照，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-29 表格分隔符默认值与进制默认基数 CLI-桌面差异文档补齐

- 本轮思考：复核 `tools/table_columns.py`、`tools/table_row_filter.py` 的 `--delimiter` 默认值与 `desktop/src/tools/text.ts` 两个表格工具字段后确认，CLI 分隔符缺省逗号 `comma`，桌面 `table-columns`、`table-row-filter` 下拉缺省管道 `|`；复核 `tools/number_base_converter.py --from/--to` 默认值与 `desktop/src/tools/number.ts` 的 `number-base` 字段后确认，CLI 源进制缺省十进制 `decimal`、目标进制缺省二进制 `binary`，桌面源进制缺省 `10`、目标进制缺省 `16`。既有 `docs/usage-boundaries.md` 只记录了表头默认状态与基数参数形式差异，未记录这两处默认值口径。本轮仅补充边界对照文档，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 表格表头默认差异条目后新增分隔符默认差异 bullet；进制转换参数形式差异条目末尾补注两边默认基数；其余边界规则正文保持原样。
- 运行方式：本轮未新增命令、参数或脚本入口；浏览器打开 `web/index.html` 即可查看既有离线页面。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅完善文档边界对照，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-29 词频统计 README collections 依赖模块命名口径对齐

- 本轮思考：AST 解析 `tools/word_frequency.py` 实际导入为 `from collections import Counter`；既有 README 依赖行写作 `collections.Counter`（模块与符号以点号连写），而仓库其余标准库符号小节统一采用“模块（符号清单）”写法（如 `decimal`（Decimal、InvalidOperation）、`typing`（Sequence）、`datetime`（date、timedelta）），模块名 `collections` 未单独列出。本轮仅对齐该依赖行措辞，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 词频统计小节依赖说明将 `collections.Counter` 改为 `collections`（Counter）；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/word_frequency.py "apple banana apple" --top 3`；本轮未新增命令、参数或页面入口。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅完善命令行文档依赖清单措辞，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-29 五个 CLI-only 文本与编码脚本的桌面覆盖缺口文档补齐

- 本轮思考：逐脚本核对 CLI argparse 定义与桌面注册表工具 id（`text.ts`、`number.ts`、`convert.ts`、`time.ts`、`repo.ts`）后确认，除既有记录的 `text_count.py`、`text_split.py` 外，`char_inspector.py`、`html_escape.py`、`text_join.py`、`text_repeat.py`、`text_reverse.py` 在桌面注册表中均无对应工具，仅提供命令行使用；既有 `docs/usage-boundaries.md` 的覆盖差异条目只说明大小写双脚本合属单一工具与 `text_count.py`/`text-stats` 口径区别，未记录这五个脚本的覆盖关系。本轮仅补充边界对照文档，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 在覆盖差异条目后新增一条 bullet，列出上述五个 CLI-only 脚本及其用途，说明桌面端不提供表单入口、命令行输出与桌面工具口径不互相替代；其余边界规则正文保持原样。
- 运行方式：本轮未新增命令、参数或脚本入口；浏览器打开 `web/index.html` 即可查看既有离线页面。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅补充边界文档覆盖关系说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-29 行换行默认宽度、表格表头默认与 JSON 输出等 CLI-桌面差异文档补齐

- 本轮思考：逐脚本复核 CLI argparse 定义与桌面注册表字段后，确认既有 `docs/usage-boundaries.md` 只覆盖人数、汇总条数、整数分析、候选项拆分与大小写/行数统计覆盖关系，仍有五处可核实的 CLI-桌面口径差异未记录：`line_wrap.py --width` 默认 80 而桌面行宽默认 30；两个表格 CLI 的 `--header` 默认关闭而桌面表头开关默认开启；`number_stats.py` 与 `text_split.py` 的 `--json` 结构化输出在桌面端无对应字段；`line_filter.py` 的互斥前缀/后缀标志与桌面单选匹配字段形式不同；`number_base_converter.py` 接受基数字符串别名而桌面为数字下拉选择。本轮仅补充边界对照文档，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 在账单分摊差异条目前新增五条 CLI-桌面差异 bullet，分别记录行换行默认宽度、表格表头默认状态、JSON 输出覆盖、行过滤匹配方式参数形式与进制转换基数参数形式；其余边界规则正文保持原样。
- 运行方式：本轮未新增命令、参数或脚本入口；浏览器打开 `web/index.html` 即可查看既有离线页面。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅完善文档边界对照，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-29 CLI 大小写双脚本与行统计工具的桌面端覆盖差异文档补齐

- 本轮思考：核对桌面注册表工具 id 与 CLI 脚本映射后确认，`text_case.py` 与 `text_case_convert.py` 在桌面端只对应单一 `text-case` 工具，两者共享同一组 upper、lower、title、capitalize、swap 转换模式，仅命令行帮助文案不同；`text_count.py` 的总行数、非空行数、空行数统计在桌面端无对应工具，而桌面 `text-stats` 输出行数、单词数、字符数、非空白字符数与 UTF-8 字节数，口径不同。既有边界文档只记录了人数、汇总条数、整数分析、候选项拆分等 CLI-桌面差异，未覆盖这两类工具对应关系；本轮仅在 `docs/usage-boundaries.md` 追加一条覆盖差异说明，不改脚本源码、桌面逻辑、测试与其他文档。
- 改动：在随机选择拆分规则差异条目之前新增“命令行独立工具与桌面端注册表的覆盖差异”条目，说明两个 CLI 大小写脚本合属桌面单一工具，以及 `text_count.py` 与桌面 `text-stats` 的输出口径互不替代；其余边界条目、适用范围与扩展约束保持原样。
- 运行方式：本轮未新增命令、参数或脚本入口；浏览器打开 `web/index.html` 即可查看既有离线页面。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅补充边界文档对应关系说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-28 首页导航补齐离线检查说明与命令面板规格文档入口

- 本轮思考：核对 `web/index.html` 导航清单与 `docs/` 已跟踪文档后确认，`docs/usage-boundaries.md`、`docs/design-notes.md`、`docs/round-2026-12-10.md` 已有首页链接，而 `docs/offline-check-notes.md`（离线检查器覆盖范围与不在范围内事项说明）与 `docs/superpowers/specs/2026-12-12-command-palette-design.md`（命令面板设计规格留档）只在根 `README.md` 目录清单中登记，首页工具/文档列表缺少对应入口；检查器只强制校验 `tools/README.md` 中的 `.py`/`.html` 引用与首页脚本入口，Markdown 文档链接缺口不影响既有基线退出码。本轮仅补齐首页两条文档导航，不改脚本源码、桌面逻辑、测试与其他文档。
- 改动：`web/index.html` 在 2026-12-10 记录链接后补入 `docs/offline-check-notes.md` 与命令面板规格链接，链接文案与既有 `tool-link` 样式一致；其余页面结构、脚本与样式保持原样。
- 运行方式：浏览器打开 `web/index.html`；本轮未新增命令、参数或页面入口。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析（较基线 48 增加两条新增文档链接，均指向仓库内已跟踪文件）；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅补齐首页文档导航入口，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 随机选择 CLI 与桌面端候选项拆分规则差异文档补齐

- 本轮思考：核对 `tools/choice_picker.py` 与 `desktop/src/tools/time.ts` 后确认，CLI `--items` 仅按英文逗号拆分候选项，候选项字符串内的换行符不按行拆分；桌面端候选项输入含换行或回车时先按行拆分、否则按逗号拆分；CLI `--file` 始终按本地文件逐行读取。`docs/usage-boundaries.md` 已有账单分摊、开发记录汇总、整数分析三处 CLI-桌面差异 bullet，随机选择缺少对应的拆分规则对照条目。本轮仅补齐该文档对照条目，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 在整数分析差异 bullet 后新增随机选择 CLI-桌面差异 bullet，说明候选项拆分规则、`--file` 逐行读取口径，以及种子非整数、抽样数量非整数等 argparse 校验失败以退出码 2 结束；其余边界规则正文保持原样。
- 运行方式：`python3 tools/check_tools.py` 复核工具引用与本地链接；`python3 tools/cleanup_report.py` 复核候选文件与失效链接；本轮未新增命令、参数或页面入口。
- 校验：`check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善文档边界对照，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 Base64 解码文件示例占位文件名 README 口径校正

- 本轮思考：复核 `tools/base64_codec.py decode --file` 示例后确认，仓库内未检入 `encoded.b64` 文件；既有 README 解码文件示例直接写该占位文件名，按示例运行会以退出码 1 报文件不存在，与其余小节文件输入示例引用仓库内真实文件的口径不一致。本轮仅校正示例占位措辞并补充前置步骤，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` Base64 小节将解码文件示例的占位文件名替换为 `<本地 Base64 文件>`，并补充先把编码输出保存为本地 Base64 文本文件的前置步骤；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/base64_codec.py encode --file tools/README.md`；先将编码结果保存为本地 Base64 文本文件，再运行 `python3 tools/base64_codec.py decode --file <本地 Base64 文件>`。
- 校验：`check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 示例数据 README 用途说明补齐 sample.csv 表格与选择工具覆盖

- 本轮思考：核对 `tools/sample.csv` 在命令行示例中的实际引用后确认，该文件除被表格列提取、表格行筛选与数值汇总小节作为 `--file` 输入外，也被随机选择小节的候选项文件示例使用；既有 README 示例数据小节只描述 `sample.json` 供 JSON 格式化工具使用，未写明 `sample.csv` 的上述工具用途，与各小节已列出的文件输入示例口径不一致。本轮仅补齐文档用途说明，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 示例输入数据小节将 `sample.csv` 的用途补充为表格列提取、表格行筛选、数值汇总与随机选择工具的本地文件输入示例；`sample.json` 的 JSON 格式化用途与两份示例数据的纯文本说明保持原样。
- 运行方式：`python3 tools/table_columns.py --file tools/sample.csv --header --columns name,city`；`python3 tools/choice_picker.py pick --file tools/sample.csv --seed 42`；本轮未新增命令、参数或页面入口。
- 校验：`check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 文本统计与摘要计算 README 空字符串输入退出码口径补齐

- 本轮思考：探针复核 `tools/text_stats.py ""` 与 `tools/hash_digest.py text ""` 后确认，前者输出行数、单词数、字符数、非空白字符数、UTF-8 字节数五项零值统计并以退出码 0 结束，后者输出空串的 SHA-256 摘要（`e3b0c442…`）并以退出码 0 结束；既有 README 这两处小节的边界说明只写了缺少输入（退出码 2）与文件不可读（退出码 1），未写明空字符串输入的输出表现与退出码 0 口径，与其余文本类小节“空输入退出码 0”的既有约定不一致。本轮仅补齐文档边界说明，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 文本统计小节边界说明追加空字符串输入输出五项零值统计、退出码仍为 0 的口径；摘要计算小节追加 `text` 子命令传入空字符串时输出空串摘要、退出码仍为 0 的口径；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/text_stats.py ""`（五项零值统计，退出码 0）；`python3 tools/hash_digest.py text ""`（空串摘要，退出码 0）。
- 校验：`check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 离线工具页面补齐跳转主内容链接与 main 地标标识

- 本轮思考：核对 `web/index.html`、`web/checklist.html` 与 `tools/stopwatch.html`、`tools/unit-converter.html` 的无障碍地标实现后确认，两个 Web 页面均提供 `.skip-link` 跳转链接与 `<main id="main-content" tabindex="-1">` 主地标，而两个离线 HTML 的 `<main>` 缺少 id、tabindex 与跳转链接；其余无障碍要素（语言、字符编码、视口、描述、配色、主题色、标题、按钮类型与可读文本、表单标签关联、aria-live 与 aria-label、id 唯一性与锚点目标）已齐备。本轮仅对齐这两处地标口径，不改脚本业务逻辑、参数、桌面逻辑、测试与 `web/` 页面。
- 改动：`tools/stopwatch.html` 与 `tools/unit-converter.html` 在 `<body>` 开头加入指向 `#main-content` 的跳转链接，`<main>` 补入 `id="main-content"` 与 `tabindex="-1"`，并补充 `main:focus` 轮廓清除与 `.skip-link` 聚焦样式；页面计时、换算逻辑与既有本地链接保持原样。
- 运行方式：浏览器直接打开两个离线 HTML；跳转链接与主地标仅服务键盘与辅助技术导航，页面仍离线运行、不发起网络请求。
- 校验：`check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善离线页面无障碍地标，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 整数分析 CLI 与桌面端数值上限差异文档补齐

- 本轮思考：核对 `tools/number_inspector.py` 与 `desktop/src/tools/number.ts` 后确认，CLI 的 `inspect`、`gcd`、`lcm` 位置参数仅经 `positive_int` 校验为大于 0 的整数，源码无任何数值上限常量；桌面端整数 A 上限为 10¹²，GCD/LCM 的整数 B 限于 JavaScript 安全整数上限。`docs/usage-boundaries.md` 第 25 条已记录桌面端这两个上限，账单分摊人数与开发记录汇总条数两处 CLI-桌面差异也已有独立 bullet，但整数分析缺少对应的 CLI 差异说明。本轮仅补齐该文档对照条目，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 在开发记录汇总差异 bullet 后新增整数分析 CLI-桌面差异 bullet，说明 CLI 无桌面端整数 A 的 10¹² 上限与 GCD/LCM 整数 B 的安全整数上限，非整数或非正数由 argparse 报错并以退出码 2 结束；其余边界规则正文保持原样。
- 运行方式：`python3 tools/check_tools.py` 复核工具引用与本地链接；`python3 tools/cleanup_report.py` 复核候选文件与失效链接；本轮未新增命令、参数或页面入口。
- 校验：`check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善文档边界对照，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 usage-boundaries 文档补齐一级标题

- 本轮思考：核对 `docs/` 各文档标题层级后确认，`design-notes.md`、`offline-check-notes.md`、`roadmap.md`、`round-2026-12-10.md` 均以一级标题 `# ` 开头，唯独 `usage-boundaries.md` 首行是项目符号 `- 使用边界`，缺少一级标题，Markdown 渲染时标题层级与其余文档不一致。本轮仅补齐标题层级，不改边界规则正文、脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 首行由 `- 使用边界` 改为一级标题 `# 使用边界`；适用范围、数据与凭证边界、输入与输出限制、扩展约束各小节文字保持原样。
- 运行方式：`python3 tools/check_tools.py` 复核工具引用与本地链接；`python3 tools/cleanup_report.py` 复核候选文件与失效链接；本轮未新增命令、参数或页面入口。
- 校验：`check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善文档标题结构，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 恢复 README 与 changelog 完整正文并补记 text_replace 必需选项

- 本轮思考：远端 `tools/README.md` 与 `docs/changelog.md` 此前被写通道截断为短文本；本轮先从父提交 `3ab5378` 的完整快照恢复两份文档正文，再复核 `text_replace.py` 的 argparse 定义，确认 `--find` 为必需选项但 README 选项说明行未登记，与其余命令行小节“必需选项在选项说明行列明”的口径不一致。本轮仅补齐文档选项条目，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`tools/README.md` 文本字面量替换小节选项说明行在 `--replace` 前补入 `--find`（必需；需要查找的字面量文本）；`docs/changelog.md` 恢复历史条目并在顶部追加本轮记录。
- 运行方式：`python3 tools/check_tools.py` 复核工具引用与本地链接；`python3 tools/cleanup_report.py` 复核候选文件与失效链接；本轮未新增命令、参数或页面入口。
- 校验：`check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 根 README 目录清单补入 tools/README.md

- 本轮思考：复核根 `README.md` 目录小节后确认，`tools/` 目录已列出，但 `tools/README.md`（命令行脚本与离线 HTML 小工具的运行方式、参数边界、退出码口径与标准库依赖说明）未在根目录清单中登记；Web 首页与一致性检查已引用该文件，根文档目录说明存在一处缺口。本轮仅补全目录清单条目，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：根 `README.md` 目录小节在 `tools/` 条目后补入 `tools/README.md` 说明条目；其余目录条目保持原样。
- 运行方式：`python3 tools/check_tools.py` 复核工具引用与本地链接；`python3 tools/cleanup_report.py` 复核候选文件与失效链接；本轮未新增命令、参数或页面入口。
- 校验：`check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善仓库目录文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-28 README 必需选项与子命令退出码 2 口径对齐

- 本轮思考：逐脚本核对 argparse 参数定义（`required=True` 选项与 `add_subparsers` 子命令）与 `tools/README.md` 边界说明后发现，账单分摊、百分比计算、随机选择、颜色转换与文本重复五个小节只描述了类型校验或运行时退出码，未明确缺失必需选项或子命令时同样由 argparse 以退出码 2 结束；本轮仅补齐这五处文档口径，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`tools/README.md` 账单分摊小节补注必需选项 `--total`、`--people`；百分比计算小节补注子命令缺失与各子命令必需选项缺失的退出码 2 口径；随机选择小节将 `--count` 缺失归入必需选项缺失说明；颜色转换小节补注 `rgb`、`hsl` 子命令必需通道选项；文本重复小节由“必需选项或位置参数”改为“缺少子命令 + 必需选项 `--count`”的准确表述。
- 运行方式：各命令行工具按既有 README 示例在本地运行；本轮未新增命令、参数或页面入口。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 Web 勾选示例页面 README 小节补充

- 本轮思考：复核 `web/` 目录文件与文档覆盖后确认，`checklist.html` 与共享脚本 `app.js` 已在 `web/index.html` 入口和清理报告候选清单中出现，但 `tools/README.md` 的工具说明只登记了 `tools/` 下的两个离线 HTML，未描述该勾选示例页面的用途、运行方式与离线状态；此前各轮文档对齐集中在命令行脚本的依赖清单、退出码与空输入口径，Web 页面说明存在一处缺口。本轮仅补充 README 说明小节，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`tools/README.md` 在示例输入数据小节前新增“路线勾选示例（Web 页面）”小节，说明页面与 app.js 的职责、浏览器直开运行方式、会话内状态保持与离线无网络请求口径；Web 首页入口由既有 `web/index.html` 链接保留，未新增页面或脚本引用。
- 运行方式：浏览器打开 `web/checklist.html`；勾选按钮的完成样式与“已完成 N / 总数”计数由 `web/app.js` 本地维护，不发起网络请求，不写入本地持久存储。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅补充命令行与页面工具文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 颜色转换与开发记录汇总 README typing 导入符号补齐

- 本轮思考：核对 `tools/color_converter.py` 与 `tools/dev_summary.py` 的导入后确认，颜色转换脚本从 `typing` 导入 `Sequence`，开发记录汇总脚本从 `typing` 导入 `Dict`、`List`、`Optional`；既有 README 这两处依赖行仅写 `typing`，未列明符号名称，与其余标准库符号小节“模块（符号清单）”的口径不一致。本轮仅补齐文档符号清单，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 颜色转换小节依赖说明补注 `typing`（Sequence），开发记录汇总小节补注 `typing`（Dict、List、Optional）；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/color_converter.py hex "#7c3aed"`；`python3 tools/dev_summary.py`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 行级与编解码类工具 README argparse 退出码 2 口径补齐

- 本轮思考：探针复核 `tools/line_wrap.py`、`tools/line_number.py`、`tools/table_columns.py`、`tools/table_row_filter.py`、`tools/number_stats.py`、`tools/char_inspector.py`、`tools/text_join.py`、`tools/text_split.py`、`tools/base64_codec.py`、`tools/url_codec.py`、`tools/html_escape.py`、`tools/text_case.py`、`tools/text_case_convert.py`、`tools/text_reverse.py` 在无法识别选项或选项参数缺失时均由 argparse 报错并以退出码 2 结束；既有 README 这些小节的边界说明只写了缺少输入（退出码 1）、类型/枚举校验失败或空字符串输入（退出码 0），未写明 argparse 参数错误的退出码 2 口径，与其余命令行小节“参数类型、枚举或缺失选项由 argparse 报错并以退出码 2 结束”的既有约定不一致。本轮仅补齐文档边界说明，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 上述十四个小节边界说明追加“无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束”；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/line_wrap.py --text "a" --bogus`（退出码 2）；`python3 tools/text_join.py --text "a" --bogus`（退出码 2）；`python3 tools/base64_codec.py encode a --bogus`（退出码 2）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 检查与清理报告脚本 README argparse 退出码 2 口径补齐

- 本轮思考：探针实测 `tools/check_tools.py` 与 `tools/cleanup_report.py` 在无法识别选项或 `--root` 参数缺失时由 argparse 报错并以退出码 2 结束；既有 README 两个小节的边界说明只写了检查失败退出码 1 与通过退出码 0，未写明 argparse 参数校验失败的退出码 2 口径，与其余命令行小节“参数类型、枚举或缺失选项由 argparse 报错并以退出码 2 结束”的既有约定不一致。本轮仅补齐文档边界说明，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 工具一致性检查、清理报告两个小节边界说明追加 argparse 参数错误退出码 2 口径；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/check_tools.py`；`python3 tools/cleanup_report.py`；`python3 tools/check_tools.py --bogus-option`（退出码 2）；`python3 tools/cleanup_report.py --bogus-option`（退出码 2）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 date_calculator.py README datetime 导入符号补齐

- 本轮思考：核对 `tools/date_calculator.py` 的导入后确认，脚本从 `datetime` 导入 `date` 与 `timedelta`；既有 README 日期计算小节依赖行仅写 `datetime`，未列明符号名称，与时间戳转换小节“datetime（datetime、timezone）”以及账单分摊、百分比计算、表格行筛选、数值汇总、文本行排序等其余标准库符号小节“模块（符号清单）”的口径不一致。本轮仅补齐文档符号清单，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 日期计算小节依赖说明将 `datetime` 补注为 `datetime`（date、timedelta）；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/date_calculator.py diff 2026-12-01 2026-12-10`；`python3 tools/date_calculator.py add 2026-12-10 14`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 行级文本工具 README argparse 参数错误退出码口径补齐

- 本轮思考：复核 `tools/line_dedupe.py`、`tools/line_sort.py`、`tools/text_normalize.py`、`tools/char_inspector.py`、`tools/text_count.py` 五个脚本的 argparse 行为后确认，未识别选项或选项参数缺失时由 argparse 报错并以退出码 2 结束；既有 README 这五个小节的边界说明只写了缺少输入（退出码 1）与空字符串输入（退出码 0），未写明 argparse 参数校验失败的退出码 2 口径，与其余命令行小节“参数类型、枚举或缺失选项由 argparse 报错并以退出码 2 结束”的既有约定不一致。本轮仅补齐文档边界说明，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 上述五个小节边界说明追加“无法识别的选项或选项参数缺失由 argparse 报错并以退出码 2 结束”；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/line_dedupe.py --text "a\nb"`；`python3 tools/line_sort.py --text "b\na"`；`python3 tools/text_normalize.py --text "  a  " --trim`；`python3 tools/char_inspector.py --text "A"`；`python3 tools/text_count.py --text "a"`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 README 文本变换类工具空字符串输入退出码口径补齐

- 本轮思考：逐探针复核接受文本输入的命令行工具在空字符串输入下的实际行为后确认，文本统计、文本反转、文本重复、大小写转换（两种形式）、Base64 编解码、URL 百分号编解码、HTML 实体转义、Unicode 字符信息、文本行合并、文本拆分、文本字面量替换、行去重、行过滤、空白规范化、行换行、行编号等小节既有边界说明未写明空字符串输入的输出与退出码口径；实测这些工具在空字符串输入下退出码均为 0，输出为空或零值统计行，与既有行级工具“空输入退出码 0”的口径一致。本轮仅补齐文档边界说明，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 上述各小节边界说明追加空字符串输入的输出表现与退出码 0 口径；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/text_stats.py ""`；`python3 tools/text_reverse.py characters --text ""`；`python3 tools/base64_codec.py encode ""`；`python3 tools/url_codec.py encode ""`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 date_calculator.py README datetime 导入符号补齐

- 本轮思考：核对 `tools/date_calculator.py` 的导入后确认，脚本从 `datetime` 导入 `date` 与 `timedelta`；既有 README 日期计算小节依赖行仅写 `datetime`，未列明符号名称，与时间戳转换小节“datetime（datetime、timezone）”以及账单分摊、百分比计算、表格行筛选、数值汇总、文本行排序等其余标准库符号小节“模块（符号清单）”的口径不一致。本轮仅补齐文档符号清单，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 日期计算小节依赖说明将 `datetime` 补注为 `datetime`（date、timedelta）；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/date_calculator.py diff 2026-12-01 2026-12-10`；`python3 tools/date_calculator.py add 2026-12-10 14`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 时间戳转换 README datetime 导入符号补齐

- 本轮思考：核对 `tools/timestamp_converter.py` 的导入后确认，脚本从 `datetime` 导入 `datetime` 与 `timezone`；既有 README 时间戳转换小节依赖行仅写 `datetime`，未列明符号名称，与账单分摊、百分比计算、表格行筛选、数值汇总、文本行排序等其余标准库符号小节“模块（符号清单）”的口径不一致。本轮仅补齐文档符号清单，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` Unix 时间戳转换小节依赖说明将 `datetime` 补注为 `datetime`（datetime、timezone）；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/timestamp_converter.py from-time 1796917404`；`python3 tools/timestamp_converter.py to-time 2026-12-11 --utc`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 百分比、工具检查与摘要计算 README 只读离线口径对齐

- 本轮思考：复核 `tools/README.md` 全部命令行小节依赖说明后确认，百分比计算、`check_tools.py` 工具一致性检查、`hash_digest.py` 摘要计算三处依赖行未写明“只读本地输入，不发起网络请求”口径：百分比小节以“不需要安装第三方包”收尾，检查工具小节以“不执行脚本业务逻辑”收尾，摘要小节以“不作为密码存储方案”收尾，与其余小节列明离线口径的表述不一致。本轮仅统一该依赖行措辞，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 百分比计算、工具一致性检查、摘要计算三处依赖说明补齐只读本地输入、不发起网络请求口径；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/percent_calculator.py of --number 240 --percent 15`；`python3 tools/check_tools.py`；`python3 tools/hash_digest.py text "Hello doubao"`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 line_sort.py README decimal 导入符号补齐

- 本轮思考：核对 `tools/line_sort.py` 的导入后确认，脚本从 `decimal` 导入 `Decimal` 与 `InvalidOperation`；既有 README 文本行排序小节依赖行仅写 `decimal`，未列明符号名称，与账单分摊、百分比计算、表格行筛选、数值汇总等其余 decimal 小节“decimal（Decimal、InvalidOperation）”的口径不一致。本轮仅补齐文档符号清单，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 文本行排序小节依赖说明将 `decimal` 补注为 `decimal`（Decimal、InvalidOperation）；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/line_sort.py --text "10\n2\n1" --numeric`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 text_case.py README 只读本地输入措辞与其余小节对齐

- 本轮思考：复核 `tools/text_case.py` 与 `tools/text_case_convert.py` 的 `read_text` 路径后确认，两者均支持 `--text` 直接取值与 `--file` 读取本地 UTF-8 文件，缺少输入时以退出码 1 报错；既有 README `text_case.py` 小节依赖行写作“只读本地 UTF-8 文件输入”，而同仓库 `text_case_convert.py` 及其余命令行小节统一为“只读本地输入，不发起网络请求”，措辞口径不一致。本轮仅统一该依赖行措辞，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` `text_case.py` 小节依赖说明将“只读本地 UTF-8 文件输入”对齐为“只读本地输入，不发起网络请求”；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/text_case.py upper --text "Hello Doubao"`；`python3 tools/text_case.py upper --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 日期、随机选择、UUID、颜色、大小写与时间戳工具 README 只读本地输入口径对齐

- 本轮思考：复核 `tools/README.md` 各命令行小节依赖说明后确认，日期计算、随机选择、UUID 生成、颜色转换、文本大小写转换与时间戳转换六处依赖行未写明“只读本地输入”口径，其中大小写转换小节写作“支持本地 UTF-8 文件输入”，与其余小节“只读本地输入，不发起网络请求”的表述不一致；本轮仅统一措辞，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 日期计算、随机选择、UUID 生成、颜色转换、`text_case.py` 大小写转换与时间戳转换六处依赖说明补齐或对齐只读本地输入口径；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/date_calculator.py diff 2026-12-01 2026-12-10`；`python3 tools/choice_picker.py pick --items 早饭,午饭,晚饭 --seed 42`；`python3 tools/uuid_generator.py --count 3`；`python3 tools/color_converter.py hex "#7c3aed"`；`python3 tools/text_case.py upper --text "Hello Doubao"`；`python3 tools/timestamp_converter.py to-time 2026-12-11 --utc`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 进制转换与 UUID 生成 README 依赖模块补齐

- 本轮思考：核对 number_base_converter.py 与 uuid_generator.py 的导入后确认，进制转换脚本使用 argparse 与 sys，UUID 生成脚本使用 argparse、sys 与 uuid；既有 README 进制转换小节依赖行仅写“Python 标准库，不需要安装第三方包”，UUID 小节漏列 sys，与其余命令行小节列明标准库模块名称的口径不一致。本轮仅补齐文档模块清单，不改脚本业务逻辑、参数与输出文案。
- 改动：tools/README.md 进制转换小节依赖说明补明 argparse、sys 与只读本地输入、不发起网络请求口径；UUID 生成小节依赖说明补充 sys；脚本源码、桌面逻辑、测试、web/ 页面与其他文档未改动。
- 运行方式：python3 tools/number_base_converter.py 255 --from decimal --to hexadecimal；python3 tools/uuid_generator.py --count 3。
- 校验：python3 tools/check_tools.py 报告 39 个工具引用、48 个 HTML 本地链接可解析，python3 tools/cleanup_report.py 检查 42 个候选文件、失效链接 0；git diff --check 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-27 整数分析与数值汇总 README 依赖模块口径对齐

- 本轮思考：核对 number_inspector.py 与 number_stats.py 的导入后确认，整数分析脚本使用 argparse 与 math，数值汇总脚本使用 argparse、json、sys、decimal（Decimal、InvalidOperation）与 pathlib；既有 README 整数分析小节依赖行未写明只读本地输入口径，数值汇总小节未列明 sys 与 decimal 符号导入，与其余命令行小节列明标准库模块名称的口径不一致。本轮仅补齐文档模块清单，不改脚本业务逻辑、参数与输出文案。
- 改动：tools/README.md 整数分析小节依赖说明补充只读本地输入、不发起网络请求的口径；数值汇总小节依赖说明补明 sys 与 decimal（Decimal、InvalidOperation）符号导入；脚本源码、桌面逻辑、测试、web/ 页面与其他文档未改动。
- 运行方式：python3 tools/number_inspector.py inspect 24；python3 tools/number_stats.py --text 1,2,3,4,5。
- 校验：python3 tools/check_tools.py 报告 39 个工具引用、48 个 HTML 本地链接可解析，python3 tools/cleanup_report.py 检查 42 个候选文件、失效链接 0；git diff --check 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 五个命令行工具 README 依赖模块补齐

- 本轮思考：核对 `tools/amount-splitter.py`、`tools/choice_picker.py`、`tools/word_frequency.py`、`tools/table_row_filter.py` 与 `tools/timestamp_converter.py` 的导入后确认，分账脚本使用 `argparse`、`sys` 与 `decimal`（Decimal、ROUND_HALF_UP），随机选择脚本使用 `argparse`、`pathlib`、`random` 与 `sys`，词频脚本使用 `argparse`、`collections.Counter`、`pathlib`、`re` 与 `sys`，表格行筛选脚本使用 `argparse`、`csv`、`io`、`decimal`（Decimal、InvalidOperation）、`pathlib` 与 `sys`，时间戳脚本使用 `argparse`、`datetime` 与 `sys`；既有 README 对应依赖行前者仅写“Python 标准库，不需要安装第三方包”，其余四处漏列 `sys` 或未写明 decimal 符号导入，与其余命令行小节列明标准库模块名称的口径不一致。本轮仅补齐文档模块清单，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 账单分摊小节依赖说明补充 `argparse`、`sys` 和 `decimal`；随机选择、词频统计小节补充 `sys`；表格行筛选小节补明 `decimal` 的 Decimal、InvalidOperation 符号导入；时间戳转换小节补充 `sys`；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/amount-splitter.py --total 128.60 --people 4`；`python3 tools/choice_picker.py pick --items 早饭,午饭,晚饭 --seed 42`；`python3 tools/timestamp_converter.py to-time 2026-12-11 --utc`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 百分比计算工具 README 依赖模块补齐

- 本轮思考：核对 `tools/percent_calculator.py` 的导入后确认，脚本使用 `argparse`、`sys` 与 `decimal`（Decimal、InvalidOperation、ROUND_HALF_UP），既有 README 依赖行仅写“Python 标准库和 Decimal”，未列明模块名称，与其余命令行小节列明标准库模块名称的口径不一致。本轮仅补齐文档模块清单，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 百分比计算小节依赖说明补充 `argparse`、`sys` 和 `decimal`；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/percent_calculator.py of --number 240 --percent 15`；`python3 tools/percent_calculator.py change --old 80 --new 100`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 日期计算工具 README 依赖模块补齐

- 本轮思考：核对 `tools/date_calculator.py` 的导入后确认，脚本使用 `argparse`、`calendar`、`datetime` 与 `sys`，既有 README 依赖行漏列 `sys`，与其余命令行小节列明标准库模块名称的口径不一致。本轮仅补齐文档模块清单，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 日期计算小节依赖说明补充 `sys`；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/date_calculator.py diff 2026-12-01 2026-12-10`；`python3 tools/date_calculator.py age 2024-02-29 --today 2026-12-10`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 摘要计算工具 README 依赖模块补齐

- 本轮思考：核对 `tools/hash_digest.py` 的导入后确认，脚本使用 `argparse`、`hashlib`、`pathlib` 与 `sys`，既有 README 依赖行漏列 `sys`，与其余命令行小节列明标准库模块名称的口径不一致。本轮仅补齐文档模块清单，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 摘要计算小节依赖说明补充 `sys`；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/hash_digest.py text "Hello doubao"`；`python3 tools/hash_digest.py file tools/README.md --algorithm sha256`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 文本统计工具 README 依赖说明补齐

- 本轮思考：按 AST 解析核对 `tools/text_stats.py` 的导入后确认，脚本使用 `argparse`、`pathlib` 与 `sys`，既有 README 依赖行仅写“Python 标准库”，未列明模块名称，与其余命令行小节的依赖说明口径不一致。本轮仅补齐文档模块清单，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 文本统计小节依赖说明补充 `argparse`、`pathlib` 和 `sys`；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/text_stats.py "Hello doubao"`；`python3 tools/text_stats.py --file tools/README.md`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 字符信息工具空字符串输入 README 口径补充

- 本轮思考：复核 `tools/char_inspector.py` 的 `read_text` 与 `inspect_characters` 路径后确认，`--text ""` 空字符串进入 `inspect_characters` 后字符列表为空，`"\n".join([])` 得到空串，标准输出无字符行、进程退出码 0；未提供 `--text` 与 `--file` 时才以退出码 1 报错。既有 README 只写明缺失输入与文件读取失败的退出表现，未补齐空字符串零输出口径，与行去重、排序等小节的空输入说明不一致。本轮仅补充文档措辞，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` Unicode 字符信息小节补充空字符串输入不输出字符行、退出码仍为 0 的说明；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/char_inspector.py --text ""`（无字符行输出，退出码 0）；`python3 tools/char_inspector.py`（缺少输入，退出码 1）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 进制转换大整数位数边界 README 口径补充

- 本轮思考：复核 `tools/number_base_converter.py` 的解析路径后确认，位置参数经 `int(args.number, source_base)` 解析，Python `int` 不设位数上限，可处理超出 Number 安全整数范围的大整数；既有 README 只说明了基数别名、字符匹配与退出码来源，未写明 CLI 一侧的整数位数边界，与 `docs/usage-boundaries.md` 中桌面端 BigInt 说明缺少 CLI 对照。本轮仅补充文档措辞，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 进制转换小节补充 CLI 使用 Python `int`，不设位数上限、可处理超安全整数范围大整数的说明；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/number_base_converter.py 999999999999999999999999999999 --from decimal --to hexadecimal`（大整数正常转换，退出码 0）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 账单分摊 Decimal 解析失败退出表现 README 口径校正

- 本轮思考：复核 `tools/amount-splitter.py` 的参数定义与实测退出状态后确认，`--total`、`--tip` 为 `type=Decimal`；输入无法解析为十进制数字时，`decimal.InvalidOperation` 在 argparse 类型转换阶段抛出，脚本 `main` 未单独捕获该异常，进程以未处理异常结束、退出码 1，标准错误附带 Python 回溯；既有 README 将其描述为「运行时错误」退出码 1，未说明异常未被捕获与回溯输出。负数总额、负数小费、人数不足、姓名数量不符仍由 `parser.error` 以退出码 2 结束，与源码一致。本轮仅校正文档措辞，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 账单分摊小节补充 Decimal 转换异常未单独捕获、退出码 1 且附带 Python 回溯的说明；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/amount-splitter.py --total 100 --people 4 --tip 12.5x`（Decimal 解析失败，退出码 1，标准错误输出回溯）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。
