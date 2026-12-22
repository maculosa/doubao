## 2026-12-23 进制转换位置参数前导正负号 README 边界补齐

- 本轮思考：复核 `tools/number_base_converter.py` 的 `int(args.number, source_base)` 与 `tools/README.md` 后发现，既有进制转换小节记录了基数白名单、别名与数字字符匹配要求，未说明位置参数允许携带前导正负号；源码对正负号前缀剥离后再按源基数解析，负数与正数均可正常转换；使用者只能从源码推断。本轮在不改动脚本业务逻辑、参数与输出文案的前提下补齐该边界说明。
- 改动：`tools/README.md` 进制转换小节边界说明补充位置参数可带前导正负号；脚本源码、桌面逻辑、测试、页面与其他文档未改动；README 提交 `e79f8769eb39a387591886b9d02c6eb26c286d0a`。
- 运行方式：`python3 tools/number_base_converter.py -10 --from decimal --to binary`；`python3 tools/number_base_converter.py +10 --from decimal --to binary`；带前导正负号的整数按源基数解析并输出目标进制结果。
- 校验：本轮在本地克隆（与 origin/main 一致，HEAD `e79f876`）静态核对 `number_base_converter.py` 的符号剥离与 `int(..., base)` 解析分支，并核对 README 新增描述；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

PLACEHOLDER_CHANGELOG_HISTORY_MARKER