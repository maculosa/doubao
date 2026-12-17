# 提交记录

## 2026-12-17 账单分摊、进制转换、百分比与整数分析工具文档边界补齐

- 本轮思考：`amount-splitter.py`、`number_base_converter.py`、`percent_calculator.py`、`number_inspector.py` 四个脚本此前 README 只列出基础命令，未写明参数别名、拒绝条件、尾差归属与标准库依赖；本轮在不改动脚本业务逻辑的前提下补齐命令行文档说明，使示例与实际参数行为对应完整。
- 改动：`tools/README.md` 账单分摊小节补充小费与姓名示例、姓名数量一致性与尾差归属说明；进制转换小节补充基数别名与解析失败退出码；百分比小节补充零值拒绝条件与无效数字退出码；整数分析小节补充正整数输入边界；各小节依赖说明对齐到实际标准库模块。
- 运行方式：`python3 tools/amount-splitter.py --total 128.60 --people 4 --tip 12 --names 张三 李四 王五 赵六`；`python3 tools/number_base_converter.py 1010 --from binary --to decimal`；`python3 tools/percent_calculator.py ratio --part 12 --whole 48`；`python3 tools/number_inspector.py lcm 12 18`。
- 校验：`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；四个脚本 `py_compile` 通过；上述 CLI 示例本地运行结果与 README 描述一致。
- 提交说明：仅完善命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。

## 2026-12-17 摘要计算工具文件读取错误处理与边界说明补齐

- 本轮思考：`hash_digest.py` 的 `handle_file` 此前只判断了文件是否存在、是否为普通文件，打开读取阶段遇到权限不足等 `OSError` 会直接抛出未处理回溯；README 摘要小节也未写明该失败边界。本轮沿用其他带文件输入工具的既有模式，补齐读取异常捕获，并在命令行文档中注明退出码行为。
- 改动：`tools/hash_digest.py` 在 `digest_file` 读取抛出 `OSError` 时输出错误信息并以退出码 1 结束；`tools/README.md` 摘要计算小节补一条文件不可读边界说明；脚本参数、输出文案、页面与其他文档未改动。
- 运行方式：`python3 tools/hash_digest.py file tools/README.md --algorithm sha256`；缺失文件用例：`python3 tools/hash_digest.py file tools/nope.md`。
- 校验：`python3 -m py_compile tools/hash_digest.py` 通过；`python3 tools/check_tools.py` 报告 39 个工具引用、48 个 HTML 本地链接可解析；`python3 tools/cleanup_report.py` 检查 42 个候选文件、失效链接 0；缺失文件与不可读文件用例均以退出码 1 报错。
- 提交说明：仅完善脚本错误处理与命令行文档边界说明，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证。