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
ARIA_LABEL_RE = re.compile(r'\baria-label\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_PRESSED_RE = re.compile(r'\baria-pressed\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_LIVE_RE = re.compile(r'\baria-live\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_HIDDEN_RE = re.compile(r'\baria-hidden\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
ARIA_EXPANDED_RE = re.compile(r'\baria-expanded\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
CONTROL_HIDDEN_RE = re.compile(r'\btype\s*=\s*(["\'])hidden\1', re.IGNORECASE)
IMG_RE = re.compile(r"<img\b([^>]*)>", re.IGNORECASE)
IMG_ALT_RE = re.compile(r'\balt\s*=\s*(["\'])(.*?)\1', re.IGNORECASE)
SKIP_HREF_PREFIXES = ("http://", "https://", "mailto:", "data:", "#")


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


def check_html_image_alts(root: Path, errors: list[str]) -> None:
    """校验图片声明 `alt` 属性；装饰图片可使用空 `alt` 文本。"""
    for page in html_pages(root):
        if not page.exists():
            continue
        text = page.read_text(encoding="utf-8")
        for match in IMG_RE.finditer(text):
            if IMG_ALT_RE.search(match.group(1)) is None:
                errors.append(f"{page.relative_to(root)}: 图片缺少 `alt` 属性")
