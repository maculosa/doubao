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
