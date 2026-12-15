#!/usr/bin/env python3
"""校验工具文档引用、文件存在性和 Python 脚本基础完整性。"""

import argparse
import ast
import re
import sys
from html import unescape
from pathlib import Path

REFERENCE_RE = re.compile(r"`([^`]+\.(?:py|html))`")
LINK_RE = re.compile(r'(?:href|src)=["\']([^"\']+)["\']')
BUTTON_RE = re.compile(r"<button\b([^>]*)>", re.IGNORECASE)
BUTTON_BLOCK_RE = re.compile(r"<button\b([^>]*)>(.*?)</button>", re.IGNORECASE | re.DOTALL)
BUTTON_TYPE_RE = re.compile(r'\btype\s*=\s*(["\'])button\1', re.IGNORECASE)
ANCHOR_BLOCK_RE = re.compile(r"<a\b([^>]*)>(.*?)</a>", re.IGNORECASE | re.DOTALL)
TEXT_TAG_RE = re.compile(r"<[^>]+>")
INPUT_ID_RE = re.compile(r'\bid\s*=\s*(["\'])([^"\']+)\1', re.IGNORECASE)
ANCHOR_RE = re.compile(r'\bhref\s*=\s*(["\'])#([^"\']+)\1', re.IGNORECASE)
LABEL_FOR_RE = re.compile(r'<label\b[^>]*\bfor\s*=\s*(["\'])([^"\']+)\1', re.IGNORECASE)
LABEL_BLOCK_RE = re.compile(r"<label\b([^>]*)>(.*?)</label>", re.IGNORECASE | re.DOTALL)
HTML_ROOT_RE = re.compile(r"<html\b([^>]*)>", re.IGNORECASE)
HTML_LANG_RE = re.compile(r'\blang\s*=\s*(["\'])([^"\']+)\1', re.IGNORECASE)
MAIN_RE = re.compile(r"<main\b([^>]*)>", re.IGNORECASE)
META_CHARSET_RE = re.compile(
    r'<meta\b[^>]*\bcharset\s*=\s*(["\'])([^"\']+)\1', re.IGNORECASE
)
META_DESC_RE = re.compile(
    r'<meta\b[^>]*\bname\s*=\s*(["\'])description\1[^>]*\bcontent\s*=\s*(["\'])(.*?)\2',
    re.IGNORECASE,
)
META_VIEWPORT_RE = re.compile(
    r'<meta\b[^>]*\bname\s*=\s*(["\'])viewport\1[^>]*\bcontent\s*=\s*(["\'])(.*?)\2',
    re.IGNORECASE,
)
META_COLOR_SCHEME_RE = re.compile(
    r'<meta\b[^>]*\bname\s*=\s*(["\'])color-scheme\1[^>]*\bcontent\s*=\s*(["\'])(.*?)\2',
    re.IGNORECASE,
)
META_THEME_COLOR_RE = re.compile(
    r'<meta\b[^>]*\bname\s*=\s*(["\'])theme-color\1[^>]*\bcontent\s*=\s*(["\'])(.*?)\2',
    re.IGNORECASE,
)
TITLE_RE = re.compile(r"<title\b[^>]*>(.*?)</title>", re.IGNORECASE | re.DOTALL)
HEADING_RE = re.compile(r"<h([1-6])\b([^>]*)>(.*?)</h\1>", re.IGNORECASE | re.DOTALL)
RESOURCE_TAG_RE = re.compile(
    r"<(?:script|link|img|iframe|audio|video|source|object|embed|track)\b([^>]*)",
    re.IGNORECASE,
)
RESOURCE_TARGET_RE = re.compile(
    r'\b(?:href|src|data|poster|srcset)=["\']([^"\']+)["\']', re.IGNORECASE
)
STYLE_BLOCK_RE = re.compile(r"<style\b[^>]*>(.*?)</style>", re.IGNORECASE | re.DOTALL)
STYLE_ATTR_RE = re.compile(r'\bstyle\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
CSS_RESOURCE_RE = re.compile(
    r"@import\s+(?:url\()?\s*['\"]?([^'\")\s;]+)|url\(\s*['\"]?([^'\")\s]+)['\"]?\s*\)",
    re.IGNORECASE,
)
ID_DUP_RE = re.compile(r'\bid\s*=\s*(["\'])([^"\']+)\1', re.IGNORECASE)
CONTROL_RE = re.compile(r"<(?:input|select|textarea)\b([^>]*)", re.IGNORECASE)
CONTROL_ARIA_NAME_RE = re.compile(
    r'\b(?:aria-label|aria-labelledby)\s*=\s*(["\'])([^"\']+)\1', re.IGNORECASE
)
ARIA_LABELLEDBY_RE = re.compile(
    r'\baria-labelledby\s*=\s*(["\'])([^"\']+)\1', re.IGNORECASE
)
ARIA_DESCRIBEDBY_RE = re.compile(
    r'\baria-describedby\s*=\s*(["\'])([^"\']+)\1', re.IGNORECASE
)
ARIA_LABEL_RE = re.compile(r'\baria-label\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_PRESSED_RE = re.compile(r'\baria-pressed\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_LIVE_RE = re.compile(r'\baria-live\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_HIDDEN_RE = re.compile(r'\baria-hidden\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_EXPANDED_RE = re.compile(r'\baria-expanded\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_CHECKED_RE = re.compile(r'\baria-checked\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_ORIENTATION_RE = re.compile(r'\baria-orientation\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_CURRENT_RE = re.compile(r'\baria-current\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_INVALID_RE = re.compile(r'\baria-invalid\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_DISABLED_RE = re.compile(r'\baria-disabled\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_REQUIRED_RE = re.compile(r'\baria-required\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_BUSY_RE = re.compile(r'\baria-busy\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_READONLY_RE = re.compile(r'\baria-readonly\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ROLE_RE = re.compile(r'\brole\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
CONTROL_HIDDEN_RE = re.compile(r'\btype\s*=\s*(["\'])hidden\1', re.IGNORECASE)
IMG_RE = re.compile(r"<img\b([^>]*)>", re.IGNORECASE)
IMG_ALT_RE = re.compile(r'\balt\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
SKIP_HREF_PREFIXES = ("http://", "https://", "mailto:", "data:", "#")

# WAI-ARIA 1.2 可渲染角色（不含抽象角色），用于校验 HTML `role` 属性取值。
VALID_ROLES = {
    # 地标角色
    "banner", "complementary", "contentinfo", "form", "main", "navigation", "region", "search",
    # 控件角色
    "alert", "alertdialog", "button", "checkbox", "combobox", "dialog", "grid", "gridcell", "link",
    "listbox", "menu", "menubar", "menuitem", "menuitemcheckbox", "menuitemradio", "option",
    "progressbar", "radio", "radiogroup", "scrollbar", "searchbox", "separator", "slider",
    "spinbutton", "switch", "tab", "tablist", "tabpanel", "textbox", "tooltip", "tree", "treegrid",
    "treeitem",
    # 文档与结构角色
    "application", "article", "blockquote", "caption", "cell", "columnheader", "code", "definition",
    "deletion", "directory", "document", "emphasis", "figure", "group", "heading", "img", "insertion",
    "list", "listitem", "mark", "math", "none", "note", "paragraph", "presentation", "row",
    "rowgroup", "rowheader", "status", "strong", "subscript", "superscript", "table", "time",
    "timer", "toolbar", "feed",
}


def referenced_files(tools_dir: Path) -> list[Path]:
    """从 tools/README.md 提取去重后的 HTML 与 Python 工具文件名。"""
    readme = tools_dir / "README.md"
    names: list[str] = []
    for match in REFERENCE_RE.finditer(readme.read_text(encoding="utf-8")):
        name = Path(match.group(1)).name
        if name not in names:
            names.append(name)
    return [tools_dir / name for name in names]


def check_python(path: Path, root: Path, errors: list[str]) -> None:
    """检查 Python 脚本的 shebang 和语法，不执行脚本业务逻辑。"""
    source = path.read_text(encoding="utf-8")
    lines = source.splitlines()
    if not lines or not lines[0].startswith("#!"):
        errors.append(f"{path.relative_to(root)}: 缺少 Python shebang")
    try:
        ast.parse(source)
    except SyntaxError as exc:
        errors.append(f"{path.relative_to(root)}: Python 语法错误: {exc}")


def html_pages(root: Path) -> list[Path]:
    """返回 Web 目录与离线浏览器工具目录下的 HTML 页面。"""
    return sorted((root / "web").glob("*.html")) + sorted((root / "tools").glob("*.html"))


def html_page_local_links(root: Path, errors: list[str]) -> set[Path]:
    """解析 Web 与离线浏览器工具 HTML 页面的本地链接和脚本引用。"""
    links: set[Path] = set()

    for page in html_pages(root):
        if not page.exists():
            errors.append(f"{page.relative_to(root)}: Web 页面入口文件不存在")
            continue

        text = page.read_text(encoding="utf-8")
        for target in LINK_RE.findall(text):
            target = target.split("#", 1)[0].split("?", 1)[0].strip()
            if not target or target.startswith(SKIP_HREF_PREFIXES):
                continue

            path = (page.parent / target).resolve()
            try:
                path.relative_to(root)
            except ValueError:
                errors.append(f"{page.relative_to(root)}: 链接指向仓库外 `{target}`")
                continue

            if not path.exists():
                errors.append(f"{page.relative_to(root)}: 链接目标不存在 `{target}`")
                continue
            links.add(path)

    return links


def check_html_buttons(root: Path, errors: list[str]) -> None:
    """校验 HTML 按钮显式声明 `type="button"`，避免默认触发表单提交。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in BUTTON_RE.finditer(text):
            if not BUTTON_TYPE_RE.search(match.group(1)):
                errors.append(f"{page.relative_to(root)}: 按钮缺少显式 `type=\"button\"`")

def check_html_button_names(root: Path, errors: list[str]) -> None:
    """校验按钮存在非空文本或无障碍可读名称，避免空按钮失去操作含义。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in BUTTON_BLOCK_RE.finditer(text):
            attrs, inner = match.group(1), match.group(2)
            aria_name = CONTROL_ARIA_NAME_RE.search(attrs)
            if aria_name and aria_name.group(2).strip():
                continue
            label = unescape(TEXT_TAG_RE.sub("", inner)).strip()
            if not label:
                errors.append(f"{page.relative_to(root)}: 按钮缺少可读文本或无障碍名称")


def check_html_link_names(root: Path, errors: list[str]) -> None:
    """校验链接存在非空文本或无障碍可读名称，避免空链接失去操作含义。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ANCHOR_BLOCK_RE.finditer(text):
            attrs, inner = match.group(1), match.group(2)
            aria_name = CONTROL_ARIA_NAME_RE.search(attrs)
            if aria_name and aria_name.group(2).strip():
                continue
            label = unescape(TEXT_TAG_RE.sub("", inner)).strip()
            if not label:
                errors.append(f"{page.relative_to(root)}: 链接缺少可读文本或无障碍名称")


def check_html_labels(root: Path, errors: list[str]) -> None:
    """校验 `<label>` 的 `for` 属性指向页面中存在的输入控件。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        input_ids = {match.group(2) for match in INPUT_ID_RE.finditer(text)}
        for match in LABEL_FOR_RE.finditer(text):
            label_for = match.group(2)
            if label_for not in input_ids:
                errors.append(
                    f"{page.relative_to(root)}: 标签 `for=\"{label_for}\"` 未指向存在的输入控件"
                )


def check_html_label_names(root: Path, errors: list[str]) -> None:
    """校验标签存在非空文本或无障碍可读名称，避免空标签失去说明含义。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in LABEL_BLOCK_RE.finditer(text):
            attrs, inner = match.group(1), match.group(2)
            aria_name = CONTROL_ARIA_NAME_RE.search(attrs)
            if aria_name and aria_name.group(2).strip():
                continue
            label = unescape(TEXT_TAG_RE.sub("", inner)).strip()
            if not label:
                errors.append(f"{page.relative_to(root)}: 标签缺少可读文本或无障碍名称")


def check_html_control_names(root: Path, errors: list[str]) -> None:
    """校验输入、选择与多行文本控件有关联标签或无障碍可读名称。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        label_for_ids = {match.group(2) for match in LABEL_FOR_RE.finditer(text)}
        for match in CONTROL_RE.finditer(text):
            attrs = match.group(1)
            if CONTROL_HIDDEN_RE.search(attrs):
                continue
            aria_name = CONTROL_ARIA_NAME_RE.search(attrs)
            if aria_name and aria_name.group(2).strip():
                continue
            id_match = INPUT_ID_RE.search(attrs)
            if id_match and id_match.group(2) in label_for_ids:
                continue
            errors.append(f"{page.relative_to(root)}: 表单控件缺少关联标签或无障碍名称")


def check_html_aria_labelledby(root: Path, errors: list[str]) -> None:
    """校验 `aria-labelledby` 引用的每个 id 指向页面中存在的元素。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        element_ids = {match.group(2) for match in ID_DUP_RE.finditer(text)}
        for match in ARIA_LABELLEDBY_RE.finditer(text):
            for referenced_id in match.group(2).split():
                if referenced_id not in element_ids:
                    errors.append(
                        f"{page.relative_to(root)}: `aria-labelledby` 引用不存在的元素 id `{referenced_id}`"
                    )


def check_html_aria_describedby(root: Path, errors: list[str]) -> None:
    """校验 `aria-describedby` 引用的每个 id 指向页面中存在的元素。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        element_ids = {match.group(2) for match in ID_DUP_RE.finditer(text)}
        for match in ARIA_DESCRIBEDBY_RE.finditer(text):
            for referenced_id in match.group(2).split():
                if referenced_id not in element_ids:
                    errors.append(
                        f"{page.relative_to(root)}: `aria-describedby` 引用不存在的元素 id `{referenced_id}`"
                    )


def check_html_aria_labels(root: Path, errors: list[str]) -> None:
    """校验 `aria-label` 非空；空名称应省略属性或改用 `aria-labelledby`。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_LABEL_RE.finditer(text):
            if not match.group(2).strip():
                errors.append(f"{page.relative_to(root)}: `aria-label` 属性为空")


def check_html_aria_pressed(root: Path, errors: list[str]) -> None:
    """校验切换按钮的 `aria-pressed` 取值为标准布尔状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_PRESSED_RE.finditer(text):
            pressed = match.group(2).strip()
            if pressed not in {"true", "false"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-pressed` 取值必须为 `true` 或 `false`"
                )


def check_html_aria_live(root: Path, errors: list[str]) -> None:
    """校验实时播报区域的 `aria-live` 取值为标准状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_LIVE_RE.finditer(text):
            live = match.group(2).strip()
            if live not in {"off", "polite", "assertive"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-live` 取值必须为 `off`、`polite` 或 `assertive`"
                )


def check_html_aria_hidden(root: Path, errors: list[str]) -> None:
    """校验隐藏元素的 `aria-hidden` 取值为标准布尔状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_HIDDEN_RE.finditer(text):
            hidden = match.group(2).strip()
            if hidden not in {"true", "false"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-hidden` 取值必须为 `true` 或 `false`"
                )


def check_html_aria_expanded(root: Path, errors: list[str]) -> None:
    """校验展开控件的 `aria-expanded` 取值为标准状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_EXPANDED_RE.finditer(text):
            expanded = match.group(2).strip()
            if expanded not in {"true", "false", "undefined"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-expanded` 取值必须为 `true`、`false` 或 `undefined`"
                )


def check_html_aria_checked(root: Path, errors: list[str]) -> None:
    """校验选中控件的 `aria-checked` 取值为标准状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_CHECKED_RE.finditer(text):
            checked = match.group(2).strip()
            if checked not in {"true", "false", "mixed", "undefined"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-checked` 取值必须为 `true`、`false`、`mixed` 或 `undefined`"
                )


def check_html_aria_orientation(root: Path, errors: list[str]) -> None:
    """校验方向控件的 `aria-orientation` 取值为标准状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_ORIENTATION_RE.finditer(text):
            orientation = match.group(2).strip()
            if orientation not in {"horizontal", "vertical", "undefined"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-orientation` 取值必须为 `horizontal`、`vertical` 或 `undefined`"
                )


def check_html_aria_current(root: Path, errors: list[str]) -> None:
    """校验当前导航项或步骤的 `aria-current` 取值为标准状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_CURRENT_RE.finditer(text):
            current = match.group(2).strip()
            if current not in {"page", "step", "location", "date", "time", "true", "false"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-current` 取值必须为 `page`、`step`、`location`、`date`、`time`、`true` 或 `false`"
                )


def check_html_aria_invalid(root: Path, errors: list[str]) -> None:
    """校验表单控件的 `aria-invalid` 取值为标准状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_INVALID_RE.finditer(text):
            invalid = match.group(2).strip()
            if invalid not in {"true", "false", "grammar", "spelling", "undefined"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-invalid` 取值必须为 `true`、`false`、`grammar`、`spelling` 或 `undefined`"
                )


def check_html_aria_disabled(root: Path, errors: list[str]) -> None:
    """校验禁用控件的 `aria-disabled` 取值为标准状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_DISABLED_RE.finditer(text):
            disabled = match.group(2).strip()
            if disabled not in {"true", "false", "undefined"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-disabled` 取值必须为 `true`、`false` 或 `undefined`"
                )


def check_html_aria_required(root: Path, errors: list[str]) -> None:
    """校验必填控件的 `aria-required` 取值为标准状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_REQUIRED_RE.finditer(text):
            required = match.group(2).strip()
            if required not in {"true", "false", "undefined"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-required` 取值必须为 `true`、`false` 或 `undefined`"
                )


def check_html_aria_busy(root: Path, errors: list[str]) -> None:
    """校验加载中区域的 `aria-busy` 取值为标准状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_BUSY_RE.finditer(text):
            busy = match.group(2).strip()
            if busy not in {"true", "false", "undefined"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-busy` 取值必须为 `true`、`false` 或 `undefined`"
                )


def check_html_aria_readonly(root: Path, errors: list[str]) -> None:
    """校验只读控件的 `aria-readonly` 取值为标准状态。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ARIA_READONLY_RE.finditer(text):
            readonly = match.group(2).strip()
            if readonly not in {"true", "false", "undefined"}:
                errors.append(
                    f"{page.relative_to(root)}: `aria-readonly` 取值必须为 `true`、`false` 或 `undefined`"
                )


def check_html_roles(root: Path, errors: list[str]) -> None:
    """校验 `role` 属性使用标准 WAI-ARIA 角色名；空角色应省略该属性。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in ROLE_RE.finditer(text):
            tokens = match.group(2).split()
            if not tokens:
                errors.append(f"{page.relative_to(root)}: `role` 属性为空")
                continue
            for token in tokens:
                if token not in VALID_ROLES:
                    errors.append(
                        f"{page.relative_to(root)}: `role` 使用了未知角色 `{token}`"
                    )


def check_html_image_alts(root: Path, errors: list[str]) -> None:
    """校验图片声明 `alt` 属性；装饰图片可使用空 `alt` 文本。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in IMG_RE.finditer(text):
            if IMG_ALT_RE.search(match.group(1)) is None:
                errors.append(f"{page.relative_to(root)}: 图片缺少 `alt` 属性")


def check_html_fragment_targets(root: Path, errors: list[str]) -> None:
    """校验 HTML 内部 `#anchor` 链接指向页面中存在的元素 id。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        element_ids = {match.group(2) for match in INPUT_ID_RE.finditer(text)}
        for match in ANCHOR_RE.finditer(text):
            anchor = match.group(2)
            if anchor not in element_ids:
                errors.append(
                    f"{page.relative_to(root)}: 内部锚点 `#{anchor}` 未指向存在的元素 id"
                )


def check_html_languages(root: Path, errors: list[str]) -> None:
    """校验 HTML 根元素声明页面语言，便于辅助技术选择正确朗读规则。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        root_match = HTML_ROOT_RE.search(text)
        if root_match is None:
            errors.append(f"{page.relative_to(root)}: 缺少 `<html>` 根元素")
        elif not HTML_LANG_RE.search(root_match.group(1)):
            errors.append(f"{page.relative_to(root)}: `<html>` 缺少 `lang` 属性")


def check_html_main_landmark(root: Path, errors: list[str]) -> None:
    """校验页面存在且仅存在一个 `<main>` 主地标。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        main_count = len(MAIN_RE.findall(text))
        if main_count == 0:
            errors.append(f"{page.relative_to(root)}: 缺少 `<main>` 主地标")
        elif main_count > 1:
            errors.append(f"{page.relative_to(root)}: 存在多个 `<main>` 主地标")


def check_html_charsets(root: Path, errors: list[str]) -> None:
    """校验 HTML 页面声明非空字符编码，避免本地文本出现乱码。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        match = META_CHARSET_RE.search(text)
        if match is None or not match.group(2).strip():
            errors.append(f"{page.relative_to(root)}: 缺少非空 `charset` 元信息")


def check_html_descriptions(root: Path, errors: list[str]) -> None:
    """校验 HTML 页面声明非空描述元信息，便于搜索摘要与辅助技术理解用途。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        match = META_DESC_RE.search(text)
        if match is None or not match.group(3).strip():
            errors.append(f"{page.relative_to(root)}: 缺少非空 `description` 元信息")


def check_html_viewports(root: Path, errors: list[str]) -> None:
    """校验 HTML 页面声明非空视口元信息，便于移动端按设备宽度缩放展示。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        match = META_VIEWPORT_RE.search(text)
        if match is None or not match.group(3).strip():
            errors.append(f"{page.relative_to(root)}: 缺少非空 `viewport` 元信息")


def check_html_color_schemes(root: Path, errors: list[str]) -> None:
    """校验 HTML 页面声明非空配色方案，保持原生控件与页面底色一致。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        match = META_COLOR_SCHEME_RE.search(text)
        if match is None or not match.group(3).strip():
            errors.append(f"{page.relative_to(root)}: 缺少非空 `color-scheme` 元信息")


def check_html_theme_colors(root: Path, errors: list[str]) -> None:
    """校验 HTML 页面声明非空主题色元信息，保持浏览器界面与页面底色一致。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        match = META_THEME_COLOR_RE.search(text)
        if match is None or not match.group(3).strip():
            errors.append(f"{page.relative_to(root)}: 缺少非空 `theme-color` 元信息")


def check_html_titles(root: Path, errors: list[str]) -> None:
    """校验 HTML 页面声明非空标题，便于标签页、书签与辅助技术识别页面用途。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        match = TITLE_RE.search(text)
        if match is None or not match.group(1).strip():
            errors.append(f"{page.relative_to(root)}: 缺少非空 `<title>` 标题")


def check_html_headings(root: Path, errors: list[str]) -> None:
    """校验页面标题层级非空、仅有一个一级标题，且标题级别不跳级。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        heading_matches = list(HEADING_RE.finditer(text))
        h1_count = 0
        previous_level: int | None = None

        for match in heading_matches:
            level = int(match.group(1))
            label = unescape(TEXT_TAG_RE.sub("", match.group(3))).strip()
            if not label:
                errors.append(f"{page.relative_to(root)}: 标题 `<h{level}>` 缺少可读文本")
            if level == 1:
                h1_count += 1
            if previous_level is not None and level > previous_level + 1:
                errors.append(
                    f"{page.relative_to(root)}: 标题级别从 `<h{previous_level}>` 跳到 `<h{level}>`"
                )
            previous_level = level

        if h1_count == 0:
            errors.append(f"{page.relative_to(root)}: 缺少 `<h1>` 一级标题")
        elif h1_count > 1:
            errors.append(f"{page.relative_to(root)}: 存在多个 `<h1>` 一级标题")

def check_html_unique_ids(root: Path, errors: list[str]) -> None:
    """校验 HTML 页面内元素 id 唯一，避免锚点与标签关联指向歧义目标。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        seen: set[str] = set()
        for match in ID_DUP_RE.finditer(text):
            element_id = match.group(2)
            if element_id in seen:
                errors.append(f"{page.relative_to(root)}: 元素 id `{element_id}` 重复出现")
            seen.add(element_id)


def check_html_external_resources(root: Path, errors: list[str]) -> None:
    """校验离线 HTML 页面不通过标签属性、内联样式、媒体、嵌入或图片引用网络资源。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for tag_match in RESOURCE_TAG_RE.finditer(text):
            for target in RESOURCE_TARGET_RE.findall(tag_match.group(1)):
                if target.startswith(("http://", "https://")):
                    errors.append(f"{page.relative_to(root)}: 离线页面引用外部网络资源 `{target}`")

        for style_match in STYLE_BLOCK_RE.finditer(text):
            for css_match in CSS_RESOURCE_RE.finditer(style_match.group(1)):
                target = (css_match.group(1) or css_match.group(2) or "").strip("'\"")
                if target.startswith(("http://", "https://")):
                    errors.append(f"{page.relative_to(root)}: 内联样式引用外部网络资源 `{target}`")

        for attr_match in STYLE_ATTR_RE.finditer(text):
            for css_match in CSS_RESOURCE_RE.finditer(attr_match.group(2)):
                target = (css_match.group(1) or css_match.group(2) or "").strip("'\"")
                if target.startswith(("http://", "https://")):
                    errors.append(f"{page.relative_to(root)}: 样式属性引用外部网络资源 `{target}`")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="校验工具文档引用、Web 页面入口链接与脚本基础完整性"
    )
    parser.add_argument("--root", type=Path, help="仓库根目录；默认按脚本位置推断")
    args = parser.parse_args()

    root = (args.root or Path(__file__).resolve().parent.parent).resolve()
    tools_dir = root / "tools"
    readme = tools_dir / "README.md"
    errors: list[str] = []

    if not readme.exists():
        print(f"Error: 找不到 {readme.relative_to(root)}", file=sys.stderr)
        return 1

    references = referenced_files(tools_dir)
    web_links = html_page_local_links(root, errors)
    check_html_languages(root, errors)
    check_html_main_landmark(root, errors)
    check_html_charsets(root, errors)
    check_html_descriptions(root, errors)
    check_html_viewports(root, errors)
    check_html_color_schemes(root, errors)
    check_html_theme_colors(root, errors)
    check_html_titles(root, errors)
    check_html_headings(root, errors)
    check_html_buttons(root, errors)
    check_html_button_names(root, errors)
    check_html_link_names(root, errors)
    check_html_labels(root, errors)
    check_html_label_names(root, errors)
    check_html_control_names(root, errors)
    check_html_aria_labelledby(root, errors)
    check_html_aria_describedby(root, errors)
    check_html_aria_labels(root, errors)
    check_html_aria_pressed(root, errors)
    check_html_aria_live(root, errors)
    check_html_aria_hidden(root, errors)
    check_html_aria_expanded(root, errors)
    check_html_aria_checked(root, errors)
    check_html_aria_orientation(root, errors)
    check_html_aria_current(root, errors)
    check_html_aria_invalid(root, errors)
    check_html_aria_disabled(root, errors)
    check_html_aria_required(root, errors)
    check_html_aria_busy(root, errors)
    check_html_aria_readonly(root, errors)
    check_html_roles(root, errors)
    check_html_image_alts(root, errors)
    check_html_fragment_targets(root, errors)
    check_html_unique_ids(root, errors)
    check_html_external_resources(root, errors)
    for path in references:
        if not path.exists():
            errors.append(f"{path.relative_to(root)}: README 引用的文件不存在")
            continue
        if path.suffix == ".py":
            check_python(path, root, errors)
        if path.suffix in {".py", ".html"} and path.resolve() not in web_links:
            errors.append(f"web/index.html: 缺少工具入口 `{path.name}`")

    if errors:
        for error in errors:
            print(f"Error: {error}", file=sys.stderr)
        return 1

    print(
        f"校验通过：{len(references)} 个工具引用、{len(web_links)} 个 HTML 页面本地链接可解析，"
        "语言声明、主地标、字符编码、页面标题、页面描述、视口元信息、配色方案元信息、主题色元信息、标题层级、按钮类型、按钮可读名称、链接可读名称、标签关联、标签可读名称、表单控件名称、aria-labelledby 引用目标、aria-describedby 引用目标、aria-label 非空、aria-pressed 布尔取值、aria-live 标准取值、aria-hidden 布尔取值、aria-expanded 标准取值、aria-checked 标准取值、aria-orientation 标准取值、aria-current 标准取值、aria-invalid 标准取值、aria-disabled 标准取值、aria-required 标准取值、aria-busy 标准取值、aria-readonly 标准取值、role 标准角色名、图片 alt 属性、内部锚点目标、元素 id 唯一性与离线外部资源检查通过，Python 脚本语法检查通过。"
    )
    return 0

if __name__ == "__main__":
    sys.exit(main())
