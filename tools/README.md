# 可运行工具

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
- 可选参数：`--limit 5` 调整记录条数；`--json` 输出结构化结果；`--root` 指定其他仓库根目录。
- 边界说明：`--limit` 须为大于 0 的整数；仓库根目录、`tools/`、`web/` 或 changelog 文件不存在时脚本仅跳过对应统计，不报错退出；只读取文件和变更记录，不修改文档、不删除文件；仅使用 Python 标准库。

## 日期计算命令行工具

- 文件：`date_calculator.py`
- 计算日期差：`python3 tools/date_calculator.py diff 2026-12-01 2026-12-10`
- 日期偏移：`python3 tools/date_calculator.py add 2026-12-10 14`；负数表示向前偏移。
- 计算年龄：`python3 tools/date_calculator.py age 2024-02-29 --today 2026-12-10`
- 日期差输出：除相差天数外，相差天数满 7 天及以上时额外输出一行“约 X 周 Y 天”的整周余数说明；不足整周时只输出相差天数。
- 边界说明：日期必须为 `YYYY-MM-DD` 格式；生日晚于参考日期、偏移天数非整数时输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`calendar` 和 `datetime`，不发起网络请求。

## 随机选择命令行工具

- 文件：`choice_picker.py`
- 随机选择一项：`python3 tools/choice_picker.py pick --items 早饭,午饭,晚饭 --seed 42`
- 抽取不重复多项：`python3 tools/choice_picker.py sample --items 一,二,三,四 --count 2 --seed 42`
- 打乱顺序：`python3 tools/choice_picker.py shuffle --items 早饭,午饭,晚饭 --seed 42`
- 文件候选项：`python3 tools/choice_picker.py pick --file tools/sample.csv --seed 42`；每行一个候选项，空白行被忽略。
- 边界说明：未提供 `--items` 也未提供 `--file`，或两者解析后均无有效候选项时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出；`sample` 子命令的 `--count` 须大于 0 且不能超过候选项数量，越界时输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`pathlib` 和 `random`；指定 `--seed` 后结果可复现，不发起网络请求。

## 摘要计算命令行工具

- 文件：`hash_digest.py`
- 计算文本摘要：`python3 tools/hash_digest.py text "Hello doubao"`
- 计算文件摘要：`python3 tools/hash_digest.py file tools/README.md --algorithm sha256`
- 支持算法：`sha256`、`sha1`、`md5`；默认使用 `sha256`。
- 边界说明：文件不存在、不是普通文件或不可读时输出错误信息，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`hashlib` 和 `pathlib`；摘要用于完整性核对，不作为密码存储方案。

## UUID 生成命令行工具

- 文件：`uuid_generator.py`
- 生成普通 UUID：`python3 tools/uuid_generator.py --count 3`
- 大写并去掉连字符：`python3 tools/uuid_generator.py --count 2 --uppercase --no-hyphens`
- 边界说明：`--count` 取值范围为 1 到 100；超出范围时输出错误信息并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse` 和 `uuid`；随机标识在本地生成，不发起网络请求。

## 词频统计命令行工具

- 文件：`word_frequency.py`
- 统计直接输入文本：`python3 tools/word_frequency.py "apple banana apple orange banana apple" --top 3`
- 统计本地文件：`python3 tools/word_frequency.py --file tools/README.md --min-length 4`
- 选项：`--top` 控制展示数量，`--min-length` 过滤短片段长度，`--keep-case` 保留大小写，`--sort alpha` 按名称排序。
- 片段定义：统计片段为连续的字母、数字或汉字序列；下划线与其他非字词字符作为分隔符，不并入片段；未开启 `--keep-case` 时片段先转小写再计数。
- 边界说明：未提供位置参数文本也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错退出；`--top` 须大于 0，`--min-length` 不能小于 0，越界时输出错误信息并以退出码 1 结束；过滤后没有符合长度条件的片段时输出“没有符合条件的文本片段。”，不以非零退出码结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`collections.Counter`、`pathlib` 和 `re`；只读本地输入，不发起网络请求。

## Base64 编解码命令行工具

- 文件：`base64_codec.py`
- 编码文本：`python3 tools/base64_codec.py encode "Hello doubao"`
- 解码文本：`python3 tools/base64_codec.py decode SGVsbG8gZG91YmFv`
- 文件输入：`python3 tools/base64_codec.py encode --file tools/README.md`
- 边界说明：未提供位置参数文本也未提供 `--file` 时输出错误信息并以退出码 1 结束；文件不存在或不可读时同样报错；输入不是标准 Base64，或解码结果不是合法 UTF-8 文本时同样输出错误信息，并以退出码 1 结束。
- 依赖说明：仅使用 Python 标准库 `argparse`、`base64`、`binascii`、`pathlib` 和 `sys`；只读本地输入，不发起网络请求。
