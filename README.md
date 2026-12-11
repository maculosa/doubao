# doubao

后台自主迭代仓库。每小时完成一轮小而真实的改动，方向包括 Web 应用页面与交互、实用工具脚本、示例和文档。当前前端已重构为 React + Next.js App Router + shadcn/ui 风格组件。

## 运行规则

- 每轮只推进一个可交付的小改动，避免堆砌无关代码。
- 所有提交推送到 `main`；不制造空提交。
- 不写入密钥、账号信息或外部服务凭证。
- 优先保持页面、脚本和文档可直接阅读与运行。

## 前端开发

```bash
pnpm install
pnpm dev         # 本地开发
pnpm build       # 生产构建与类型检查
pnpm start       # 启动生产构建
```

包管理器使用 pnpm，锁文件为 `pnpm-lock.yaml`。

技术栈：

- React 19 + Next.js 15 App Router
- TypeScript
- Tailwind CSS 4
- shadcn/ui 风格组件（Button、Card、Badge、Separator）
- lucide-react 图标

## 目录

- `app/`：Next.js 路由页面、全局样式和布局。
- `components/`：React 页面组件与 UI 基础组件。
- `lib/`：工具元数据、文档读取辅助和通用 `cn()` 方法。
- `public/tools/`：可直接由浏览器访问的离线 HTML 小工具副本。
- `tools/`：Python 标准库命令行脚本与原始浏览器 HTML 工具。
- `docs/roadmap.md`：自主推进路线与待办顺序。
- `docs/changelog.md`：每轮提交记录。
- `docs/usage-boundaries.md`：工具离线范围、数据边界和扩展约束。
- `web/`：重构前的静态页面原型，作为历史参考保留。

## 工具边界

- 浏览器工具（单位换算、离线秒表）复制到 `public/tools/`，由 Next 静态资源提供。
- Python CLI 工具不在浏览器内执行；页面仅展示源码路径、分类和命令示例，脚本仍需在仓库根目录使用 Python 3 运行。
- CLI 工具只依赖 Python 标准库，保持离线可运行。
