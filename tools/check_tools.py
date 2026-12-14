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
