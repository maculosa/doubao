# 可运行工具

## 单位换算器

- 文件：`unit-converter.html`
- 运行方式：用浏览器直接打开 `tools/unit-converter.html`，无需安装依赖、无需构建。
- 支持类别：长度、重量、温度。
- 离线说明：页面不引用外部网络资源，断网也可使用。
- 边界说明：数值输入为空或无法解析为有限数字时，页面提示“请输入有效数值”；换算结果固定保留四位小数；切换换算类别时重置单位选择与结果。

## 离线秒表

- 文件：`stopwatch.html`
- 运行方式：用浏览器直接打开 `tools/stopwatch.html`。
- 功能：开始、暂停、继续、重置和计圈记录。
- 离线说明：计时逻辑在浏览器本地完成，不依赖外部接口。
- 边界说明：未开始计时前“计圈”与“重置”按钮处于禁用状态；计圈记录按最新一圈排在最前；计时与计圈状态仅保存在当前浏览器页面会话中，刷新后恢复初始状态。

## 账单分摊命令行工具

- 文件：`amount-splitter.py`
- 运行方式：`python3 tools/amount-splitter.py --total 128.60 --people 4`
- 可选参数：`--tip` 表示小费或服务费，`--names` 按顺序指定分摊人员。
- 边界说明：账单总额与小费不能为负数，分摊人数至少为 1；`--names` 提供时数量须与人数一致；未提供姓名时自动按“成员 1”“成员 2”……顺序命名；总额加小费后先按分取整，每人份额四舍五入到分，分摊尾差由最后一位成员承担；参数不合法时输出错误信息并以非零退出码结束。
- 依赖说明：仅使用 Python 标准库，不需要安装第三方包。

## 进制转换命令行工具

- 文件：`number_base_converter.py`
- 运行方式：`python3 tools/number_base_converter.py 255 --from decimal --to hexadecimal`
- 支持基数：二进制、八进制、十进制、十六进制。
- 示例：`python3 tools/number_base_converter.py 1010 --from binary --to decimal` 输出十进制 `10`。
- 边界说明：`--from` 与 `--to` 仅接受二进制、八进制、十进制、十六进制及其别名；数字字符须与源基数匹配，非法基数或非法字符时输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库，不需要安装第三方包。

## 文本统计命令行工具

- 文件：`text_stats.py`
- 运行方式：`python3 tools/text_stats.py "Hello doubao"`
- 文件模式：`python3 tools/text_stats.py --file tools/README.md`
- 统计内容：行数、单词数、字符数、非空白字符数和 UTF-8 字节数。
- 边界说明：位置参数文本与 `--file` 不能同时提供；文件不存在或不可读时输出错误信息，并以退出码 1 结束；输入方式冲突时由 argparse 报错退出。
- 依赖说明：仅使用 Python 标准库，不需要安装第三方包。

## 百分比计算命令行工具

- 文件：`percent_calculator.py`
- 计算百分比：`python3 tools/percent_calculator.py of --number 240 --percent 15`
- 计算变化率：`python3 tools/percent_calculator.py change --old 80 --new 100`
- 计算占比：`python3 tools/percent_calculator.py ratio --part 12 --whole 48`
- 边界说明：输入须为可解析的十进制数字；计算变化率时旧值不能为 0，计算占比时整体数值不能为 0；参数不合法时输出错误信息并以非零退出码结束；展示的数值与结果均按 ROUND_HALF_UP 四舍五入保留两位小数。
- 依赖说明：仅使用 Python 标准库和 Decimal 做精确小数处理，不需要安装第三方包。

## 整数分析命令行工具

- 文件：`number_inspector.py`
- 分析因数、质数与质因数分解：`python3 tools/number_inspector.py inspect 24`
- 计算最大公约数：`python3 tools/number_inspector.py gcd 12 18`
- 计算最小公倍数：`python3 tools/number_inspector.py lcm 12 18`
- 边界说明：`inspect`、`gcd`、`lcm` 的输入均须为大于 0 的整数；非整数或非正数时输出错误信息并以非零退出码结束。
- 依赖说明：仅使用 Python 标准库 `argparse` 与 `math`，输入必须为大于 0 的整数。

## 工具一致性检查命令行工具

- 文件：`check_tools.py`
- 运行方式：`python3 tools/check_tools.py`
- 检查内容：README 引用文件是否存在、首页与勾选页面的工具入口、本地链接和脚本引用是否可解析、HTML 根元素是否声明 `lang`、页面是否存在且仅存在一个 `<main>` 主地标、页面是否声明非空 `charset` 字符编码、`description`、`viewport`、`color-scheme` 与 `theme-color` 元信息、页面是否声明非空 `<title>` 标题、标题层级是否非空、仅有一个一级标题且不跳级、按钮是否显式声明 `type="button"`、按钮是否具有可读文本或无障碍名称、链接是否具有可读文本或无障碍名称、输入与选择控件是否有关联标签或无障碍名称、图片是否声明 `alt` 属性（装饰图片可使用空 `alt`）、`<label>` 是否具有可读文本或无障碍名称、`<label>` 的 `for` 是否指向存在的输入控件、`aria-labelledby` 引用的元素 id 是否存在、`aria-describedby` 引用的元素 id 是否存在、`aria-label` 属性是否非空、`aria-pressed` 取值是否为 `true` 或 `false`、`aria-live` 取值是否为 `off`、`polite` 或 `assertive`、`aria-hidden` 取值是否为 `true` 或 `false`、`aria-expanded` 取值是否为 `true`、`false` 或 `undefined`、`aria-checked` 取值是否为 `true`、`false`、`mixed` 或 `undefined`、`aria-orientation` 取值是否为 `horizontal`、`vertical` 或 `undefined`、`aria-current` 取值是否为 `page`、`step`、`location`、`date`、`time`、`true` 或 `false`、`aria-invalid` 取值是否为 `true`、`false`、`grammar`、`spelling` 或 `undefined`、`aria-disabled` 取值是否为 `true`、`false` 或 `undefined`、`aria-required` 取值是否为 `true`、`false` 或 `undefined`、`aria-busy` 取值是否为 `true`、`false` 或 `undefined`、`aria-readonly` 取值是否为 `true`、`false` 或 `undefined`、`role` 是否使用标准 WAI-ARIA 角色名、内部 `#anchor` 链接是否指向存在的元素 id、页面内元素 id 是否唯一、离线页面是否通过脚本、样式、图片、内嵌框架、音频、视频、嵌入对象或轨道引用外部网络资源，并检查标签属性中的 `data`、`poster`、`srcset` 以及内联样式块和样式属性中的 `url()`、`@import` 资源地址、Python 脚本是否包含 shebang、Python 源码是否可解析。
- 依赖说明：仅使用 Python 标准库 `argparse`、`ast`、`re` 和 `pathlib`，不执行脚本业务逻辑。
