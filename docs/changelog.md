## 2026-12-26 账单分摊 Decimal 解析失败退出表现 README 口径校正

- 本轮思考：复核 `tools/amount-splitter.py` 的参数定义与实测退出状态后确认，`--total`、`--tip` 为 `type=Decimal`；输入无法解析为十进制数字时，`decimal.InvalidOperation` 在 argparse 类型转换阶段抛出，脚本 `main` 未单独捕获该异常，进程以未处理异常结束、退出码 1，标准错误附带 Python 回溯；既有 README 将其描述为「运行时错误」退出码 1，未说明异常未被捕获与回溯输出。负数总额、负数小费、人数不足、姓名数量不符仍由 `parser.error` 以退出码 2 结束，与源码一致。本轮仅校正文档措辞，不改脚本业务逻辑、参数与输出文案。
- 改动：`tools/README.md` 账单分摊小节补充 Decimal 转换异常未单独捕获、退出码 1 且附带 Python 回溯的说明；脚本源码、桌面逻辑、测试、`web/` 页面与其他文档未改动。
- 运行方式：`python3 tools/amount-splitter.py --total 100 --people 4 --tip 12.5x`（Decimal 解析失败，退出码 1，标准错误输出回溯）。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析，`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过。
- 提交说明：仅完善命令行文档说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-26 开发记录汇总条数 CLI/桌面端边界对照补充
