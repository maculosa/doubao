#!/usr/bin/env python3
"""离线文本空白规范化命令行工具。"""

import argparse
import re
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


def normalize_line(line: str, args: argparse.Namespace) -> str:
    """按选项规范化单行空白。"""
    if args.trim:
        line = line.strip()
    if args.collapse_spaces:
        line = re.sub(r"\s+", " ", line)
    return line


def normalize_lines(text: str, args: argparse.Namespace) -> list[str]:
    """规范化输入文本中的各行，并按规则处理空行。"""
    result: list[str] = []

    for raw_line in text.splitlines():
        line = normalize_line(raw_line, args)
        if not line and not args.keep_empty:
            continue
        result.append(line)

    return result


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本空白规范化命令行工具")
    parser.add_argument("--text", help="待规范化的多行文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    parser.add_argument("--trim", action="store_true", help="去除行首尾空白")
    parser.add_argument("--collapse-spaces", action="store_true", help="将连续空白压缩为单个空格")
    parser.add_argument("--keep-empty", action="store_true", help="保留空行；默认跳过空行")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    lines = normalize_lines(read_text(arguments), arguments)
    print("\n".join(lines))
