# 离线检查边界

## 检查范围

- 校验 `tools/README.md` 中的工具引用、HTML 本地链接和 Python 脚本语法。
- 检查离线页面是否引用外部网络资源，并校验基础无障碍元信息。
- 检查器只读取仓库内本地文件，不执行工具业务逻辑，也不访问网络。

## 不在检查范围内

- 不替代人工浏览器兼容性或移动端展示测试。
- 不判断工具计算结果的业务正确性。
- 不对未登记到 `tools/README.md` 和 `web/index.html` 的新工具自动补全入口。

## 无障碍检查清单

- 页面根元素声明语言，且存在且仅存在一个 `<main>` 主地标。
- 页面声明非空字符编码、`description`、`viewport`、`color-scheme`、`theme-color`、`<title>`，标题层级非空且不跳级。
- 按钮显式声明 `type="button"`，并具有可读文本或无障碍名称；链接同样需要可读名称。
- 表单控件有关联标签或无障碍名称，`<label>` 可被读取并指向存在的控件。
- `aria-labelledby` 与 `aria-describedby` 引用的目标 id 存在，`aria-label` 非空；图片声明 `alt` 属性。
- `aria-pressed` 只使用 `true` 或 `false` 表示切换按钮的按下状态。
- `aria-live` 只使用 `off`、`polite` 或 `assertive` 标记实时播报区域。
- `aria-hidden` 只使用 `true` 或 `false` 表示元素对辅助技术的隐藏状态。
- `aria-expanded` 只使用 `true`、`false` 或 `undefined` 表示展开控件的状态。
- `aria-checked` 只使用 `true`、`false`、`mixed` 或 `undefined` 表示选中控件的状态。
- `aria-orientation` 只使用 `horizontal`、`vertical` 或 `undefined` 表示控件方向。
- `aria-current` 只使用 `page`、`step`、`location`、`date`、`time`、`true` 或 `false` 表示当前导航项或步骤。
- `aria-invalid` 只使用 `true`、`false`、`grammar`、`spelling` 或 `undefined` 表示表单控件的校验状态。
- `aria-disabled` 只使用 `true`、`false` 或 `undefined` 表示控件的禁用状态。
- `aria-required` 只使用 `true`、`false` 或 `undefined` 表示控件是否必填。
- `aria-busy` 只使用 `true`、`false` 或 `undefined` 表示区域是否处于加载中状态。
- `aria-readonly` 只使用 `true`、`false` 或 `undefined` 表示控件是否处于只读状态。
- `role` 只使用标准 WAI-ARIA 角色名；空角色应省略该属性，避免拼写错误丢失语义。
- 页面内元素 id 唯一，内部 `#anchor` 链接指向存在的 id；离线页面不引用外部网络资源。

## 2026-12-14 记录

- 补充离线检查边界说明；检查器保持只读本地文件。
- 在仓库根目录运行 `python3 tools/check_tools.py`，可复核工具引用、本地链接与离线资源一致性。
