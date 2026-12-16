#!/usr/bin/env python3
"""离线文本行去重命令行工具。"""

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


def make_key(line: str, args: argparse.Namespace) -> str:
    """生成用于判断重复的规范化行内容。"""
    key = line.strip() if args.trim else line
    if args.ignore_case:
        key = key.casefold()
    return key


def deduplicate(text: str, args: argparse.Namespace) -> list[str]:
    """按首次出现顺序去除重复行。"""
    seen: set[str] = set()
    result: list[str] = []

    for raw_line in text.splitlines():
        line = raw_line.strip() if args.trim else raw_line
        if not line and not args.keep_empty:
            continue

        key = make_key(line, args)
        if key in seen:
            continue
        seen.add(key)
        result.append(line)

    return result


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本行去重命令行工具")
    parser.add_argument("--text", help="待去重的多行文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    parser.add_argument("--ignore-case", action="store_true", help="比较时忽略大小写")
    parser.add_argument("--trim", action="store_true", help="比较前去除行首尾空白")
    parser.add_argument("--keep-empty", action="store_true", help="保留空行；默认跳过空行")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    lines = deduplicate(read_text(arguments), arguments)
    print("\n".join(lines))
