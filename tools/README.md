## 百分比计算命令行工具

- 文件：`percent_calculator.py`
- 计算百分比：`python3 tools/percent_calculator.py of --number 240 --percent 15`
- 计算变化率：`python3 tools/percent_calculator.py change --old 80 --new 100`
- 计算占比：`python3 tools/percent_calculator.py ratio --part 12 --whole 48`
- 边界说明：输入须为可解析的十进制数字；计算变化率时旧值不能为 0，计算占比时整体数值不能为 0；argparse 校验失败（无效数字、旧值为 0、整体为 0）以退出码 2 结束，其余运行错误以非零退出码结束；展示的数值与结果均按 ROUND_HALF_UP 四舍五入保留两位小数。
- 依赖说明：仅使用 Python 标准库和 Decimal 做精确小数处理，不需要安装第三方包。

## 整数分析命令行工具

- 文件：`number_inspector.py`
- 分析因数、质数与质因数分解：`python3 tools/number_inspector.py inspect 24`
- 计算最大公约数：`python3 tools/number_inspector.py gcd 12 18`
- 计算最小公倍数：`python3 tools/number_inspector.py lcm 12 18`
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；`inspect`、`gcd`、`lcm` 的输入均须为大于 0 的整数；非整数或非正数由 argparse 类型校验报错，以退出码 2 结束。
- 依赖说明：仅使用 Python 标准库 `argparse` 与 `math`，输入必须为大于 0 的整数。

## 工具一致性检查命令行工具

- 文件：`check_tools.py`
- 运行方式：`python3 tools/check_tools.py`
- 检查内容：README 引用文件是否存在、首页与勾选页面的工具入口、本地链接和脚本引用是否可解析、HTML 根元素是否声明 `lang`、页面是否存在且仅存在一个 `<main>` 主地标、页面是否声明非空 `charset` 字符编码、`description`、`viewport`、`color-scheme` 与 `theme-color` 元信息、页面是否声明非空 `<title>` 标题、标题层级是否非空、仅有一个一级标题且不跳级、按钮是否显式声明 `type="button"`、按钮是否具有可读文本或无障碍名称、链接是否具有可读文本或无障碍名称、输入与选择控件是否有关联标签或无障碍名称、图片是否声明 `alt` 属性（装饰图片可使用空 `alt`）、`<label>` 是否具有可读文本或无障碍名称、`<label>` 的 `for` 是否指向存在的输入控件、`aria-labelledby` 引用的元素 id 是否存在、`aria-describedby` 引用的元素 id 是否存在、`aria-label` 属性是否非空、`aria-pressed` 取值是否为 `true` 或 `false`、`aria-live` 取值是否为 `off`、`polite` 或 `assertive`、`aria-hidden` 取值是否为 `true` 或 `false`、`aria-expanded` 取值是否为 `true`、`false` 或 `undefined`、`aria-checked` 取值是否为 `true`、`false`、`mixed` 或 `undefined`、`aria-orientation` 取值是否为 `horizontal`、`vertical` 或 `undefined`、`aria-current` 取值是否为 `page`、`step`、`location`、`date`、`time`、`true` 或 `false`、`aria-invalid` 取值是否为 `true`、`false`、`grammar`、`spelling` 或 `undefined`、`aria-disabled` 取值是否为 `true`、`false` 或 `undefined`、`aria-required` 取值是否为 `true`、`false` 或 `undefined`、`aria-busy` 取值是否为 `true`、`false` 或 `undefined`、`aria-readonly` 取值是否为 `true`、`false` 或 `undefined`、`role` 是否使用标准 WAI-ARIA 角色名、内部 `#anchor` 链接是否指向存在的元素 id、页面内元素 id 是否唯一、离线页面是否通过脚本、样式、图片、内嵌框架、音频、视频、嵌入对象或轨道引用外部网络资源，并检查标签属性中的 `data`、`poster`、`srcset` 以及内联样式块和样式属性中的 `url()`、`@import` 资源地址、Python 脚本是否包含 shebang、Python 源码是否可解析。
- 可选参数：`--root` 指定其他仓库根目录；默认按脚本位置推断。
- 依赖说明：仅使用 Python 标准库 `argparse`、`ast`、`re` 和 `pathlib`，不执行脚本业务逻辑。

## 清理报告命令行工具

- 文件：`cleanup_report.py`
- 运行方式：`python3 tools/cleanup_report.py`
- 报告内容：检查页面与文档引用的本地链接是否存在，并列出 `tools/`、`web/` 中未被入口文档引用的候选文件。
- 可选参数：`--root` 指定其他仓库根目录；默认按脚本位置推断。
- 边界说明：脚本只输出报告，不删除文件；仅使用 Python 标准库，不发起网络请求。

## 开发记录汇总命令行工具

- 文件：`dev_summary.py`
- 运行方式：`python3 tools/dev_summary.py`
- 报告内容：统计 `tools/` 与 `web/` 下的脚本和页面文件，并展示 `docs/changelog.md` 中最近几条变更记录。
- 可选参数：`--limit` 调整记录条数（缺省 `3`）；`--json` 输出结构化结果；`--root` 指定其他仓库根目录。
- 边界说明：`--limit` 须为大于 0 的整数；`--limit` 非整数由 argparse 报错并以退出码 2 结束，取值小于 1 为运行时错误并以退出码 1 结束；仓库根目录、`tools/`、`web/` 或 changelog 文件不存在时脚本仅跳过对应统计，不报错退出；只读取文件和变更记录，不修改文档、不删除文件；仅使用 Python 标准库。

## 日期计算命令行工具

- 文件：`date_calculator.py`
- 计算日期差：`python3 tools/date_calculator.py diff 2026-12-01 2026-12-10`
- 日期偏移：`python3 tools/date_calculator.py add 2026-12-10 14`；负数表示向前偏移。
- 计算年龄：`python3 tools/date_calculator.py age 2024-02-29 --today 2026-12-10`；`--today` 留空时默认使用系统当天日期。
- 日期差输出：除相差天数外，相差天数满 7 天及以上时额外输出一行“约 X 周 Y 天”的整周余数说明；不足整周时只输出相差天数。
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；日期必须为 `YYYY-MM-DD` 格式；日期格式错误或偏移天数非整数由 argparse 报错，以退出码 2 结束；生日晚于参考日期、日期偏移结果超出 `datetime` 可表示范围为运行时错误，以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`calendar` 和 `datetime`，不发起网络请求。

## 随机选择命令行工具

- 文件：`choice_picker.py`
- 随机选择一项：`python3 tools/choice_picker.py pick --items 早饭,午饭,晚饭 --seed 42`
- 抽取不重复多项：`python3 tools/choice_picker.py sample --items 一,二,三,四 --count 2 --seed 42`
- 打乱顺序：`python3 tools/choice_picker.py shuffle --items 早饭,午饭,晚饭 --seed 42`
- 文件候选项：`python3 tools/choice_picker.py pick --file tools/sample.csv --seed 42`；每行一个候选项，去除首尾空白，空白行被忽略。
- 候选项拆分：`--items` 仅按英文逗号拆分，去除首尾空白并忽略空项；候选项字符串内的换行符不会按行拆分（桌面端优先按换行拆分，两侧规则不同）；`--items` 与 `--file` 同时提供时候选项合并，文件候选项在前、命令行候选项在后。
- 边界说明：缺少子命令由 argparse 报错并以退出码 2 结束；`sample` 子命令缺少必需的 `--count` 时同样以退出码 2 结束；未提供 `--items` 也未提供 `--file`，或两者解析后均无有效候选项时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出；`sample` 子命令的 `--count` 须大于 0 且不能超过候选项数量，越界时输出错误信息并以退出码 1 结束；`--seed` 接受整数种子，填写后同一候选项集合与同一子命令的结果可复现，留空时使用系统随机源；种子不是整数时由 argparse 报错并以退出码 2 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `random`；指定 `--seed` 后结果可复现，不发起网络请求。
