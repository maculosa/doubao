## 2026-12-29 日期偏移天数默认值 CLI-桌面差异文档补齐

- 本轮思考：复核 `tools/date_calculator.py` 的 `add` 子命令与 `desktop/src/tools/time.ts` 的 `date-calculator` 字段后确认，CLI `days` 为必需位置参数、无默认值；桌面 `days` 字段 `defaultValue` 为 `14`。既有 `docs/usage-boundaries.md` 日期计算条目只记录范围校验与错误呈现差异，未记录这一偏移天数默认值口径差异。本轮仅补充边界对照文档，不改脚本源码、桌面逻辑、测试与 `web/` 页面。
- 改动：`docs/usage-boundaries.md` 日期计算差异 bullet 内补入偏移天数默认值两边不同的说明；其余边界规则正文保持原样。
- 运行方式：本轮未新增命令、参数或页面入口；浏览器打开 `web/index.html` 即可查看既有离线页面。
- 校验：`check_tools.py` 报告 39 个工具引用、50 个 HTML 本地链接可解析；`cleanup_report.py` 检查 42 个候选文件、失效链接 0；`git diff --check` 通过；Python 脚本语法检查通过。
- 提交说明：仅完善文档边界对照，不删除文件，不强制推送，不发起网络请求，不写入密钥或凭证；roadmap 中 text_case 重复脚本合并仍属人工确认项，本轮未触碰。

## 2026-12-29 CLI-only 文本拆分脚本桌面覆盖清单补齐