#!/usr/bin/env python3
"""离线文本行过滤命令行工具。"""

import argparse
import sys
from pathlib import Path


def read_text(args: argparse.Namespace) -> str:
    """从命令行文本或本地 UTF-8 文件读取输入。"""
    if args.file:
        try:
            return Path(args.file).read_text(encoding="utf-8")
        except OSError as exc:
            print(f"Error: 无法读取文件: {exc}", file=sys.stderr)
            raise SystemExit(1)

    if args.text is not None:
        return args.text

    print("Error: 请提供 --text 或 --file", file=sys.stderr)
    raise SystemExit(1)


def normalize(value: str, args: argparse.Namespace) -> str:
    """生成用于匹配的规范化文本。"""
    value = value.strip() if args.trim else value
    return value.casefold() if args.ignore_case else value


def line_matches(line: str, args: argparse.Namespace) -> bool:
    """判断一行是否包含指定字面量；可改为前缀或后缀匹配。"""
    target = normalize(line, args)
    needle = normalize(args.find, args)

    if args.starts_with:
        return target.startswith(needle)
    if args.ends_with:
        return target.endswith(needle)
    return needle in target


def filter_lines(text: str, args: argparse.Namespace) -> list[str]:
    """按匹配条件保留或排除文本行。"""
    result: list[str] = []

    for raw_line in text.splitlines():
        line = raw_line.strip() if args.trim else raw_line
        if not line and not args.keep_empty:
            continue

        matched = line_matches(line, args)
        if args.invert:
            matched = not matched

        if matched:
            result.append(line)

    return result


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本行过滤命令行工具")
    parser.add_argument("--text", help="待过滤的多行文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    parser.add_argument("--find", required=True, help="需要匹配的字面量文本")
    parser.add_argument("--ignore-case", action="store_true", help="匹配时忽略大小写")
    parser.add_argument("--trim", action="store_true", help="匹配前去除行首尾空白")
    parser.add_argument("--invert", action="store_true", help="保留不匹配的行")
    parser.add_argument("--keep-empty", action="store_true", help="保留空行；默认跳过空行")

    match_mode = parser.add_mutually_exclusive_group()
    match_mode.add_argument("--starts-with", action="store_true", help="按行首前缀匹配")
    match_mode.add_argument("--ends-with", action="store_true", help="按行尾后缀匹配")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    lines = filter_lines(read_text(arguments), arguments)
    print("\n".join(lines))
