#!/usr/bin/env python3
"""离线文本行统计命令行工具。"""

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


def count_lines(text: str, args: argparse.Namespace) -> list[str]:
    """统计非空行与总行数；可选去除行首尾空白后输出。"""
    lines = text.splitlines()
    if args.trim:
        lines = [line.strip() for line in lines]

    def is_empty(line: str) -> bool:
        return not line.strip() if args.trim else not line

    non_empty = [line for line in lines if not is_empty(line)]
    return [
        f"total={len(lines)}",
        f"non_empty={len(non_empty)}",
        f"empty={len(lines) - len(non_empty)}",
    ]


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本行统计命令行工具")
    parser.add_argument("--text", help="待统计的多行文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    parser.add_argument("--trim", action="store_true", help="判断空行前去除行首尾空白，并输出去除首尾空白后的行")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    print("\n".join(count_lines(read_text(arguments), arguments)))
