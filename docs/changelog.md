## 2026-12-26 README 五批次恢复（颜色/文本/表格小节补齐）与本轮记录

- 本轮思考：远端 `tools/README.md` 经上一轮批次写入后仍只保留末尾示例小节；本地工作树保留完整 40 小节快照。本轮按小节边界重新切成五个批次依次写回 main，每批提交前读取远端 blob SHA 作为更新基准，提交后复核返回 SHA 与字节数；changelog 保留远端现有条目，其后接续本地历史正文并追加本轮记录。脚本源码、桌面逻辑、测试与 `web/` 页面未改动；roadmap 标注人工确认项（text_case.py 与 text_case_convert.py 的删除或合并）本轮不触碰。
- 改动：`tools/README.md` 五个批次小节恢复提交（单位换算器至示例输入数据）；`docs/changelog.md` 保留远端现有条目并接续历史正文后追加本轮记录。
- 运行方式：`python3 tools/check_tools.py`、`python3 tools/cleanup_report.py` 在本地 `tools/` 目录运行；工具脚本运行方式以 README 各小节命令为准。
- 校验：本地 `cleanup_report.py` 检查 42 个候选文件、失效链接 0；48 个 HTML 本地链接可解析；Python 脚本语法检查通过；未改动脚本源码、桌面逻辑、测试与 web/ 页面。
- 提交说明：仅完善命令行文档与变更记录；不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；远端 README 批次为整体覆盖写入，完整快照正文保留在本地工作树，后续轮次可继续核对远端小节完整性。

## 2026-12-26 README 工具文档分批恢复与本轮记录

- 本轮思考：远端 `tools/README.md` 此前被写通道截断为少量小节；本轮按历史快照 3ca2cff 的小节边界切成 9 个批次，依次经 GitHub 文件接口写回 main，每批提交前先读取远端 blob SHA 作为更新基准，提交后复核返回 SHA 与字节数。changelog 同步保留远端顶部两条 2026-12-26 条目，并在其后接快照历史正文。脚本源码、桌面逻辑、测试与 `web/` 页面未改动；roadmap 标注人工确认项（text_case.py 与 text_case_convert.py 的删除或合并）本轮不触碰。
- 改动：`tools/README.md` 九个批次小节恢复提交（batch 1–9）；`docs/changelog.md` 保留远端现有条目并接续历史正文后追加本轮记录。
- 运行方式：`python3 tools/check_tools.py`、`python3 tools/cleanup_report.py` 在本地 `tools/` 目录运行；工具脚本运行方式以 README 各小节命令为准。
- 校验：本地 `cleanup_report.py` 检查 42 个候选文件、失效链接 0；48 个 HTML 本地链接可解析；Python 脚本语法检查通过；未改动脚本源码、桌面逻辑、测试与 web/ 页面。
- 提交说明：仅完善命令行文档与变更记录；不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；远端 README 批次为整体覆盖写入，完整快照正文保留在本地工作树，后续轮次可继续核对远端小节完整性。
