#!/usr/bin/env python3
"""离线文本行合并命令行工具。"""

import argparse
import sys
from pathlib import Path

SEPARATORS = {
    "comma": ",",
    "space": " ",
    "pipe": "|",
    "tab": chr(9),
    "newline": chr(10),
    "semicolon": ";",
}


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


def resolve_separator(args: argparse.Namespace) -> str:
    """返回命名分隔符或命令行字面量分隔符。"""
    if args.literal_separator is not None:
        return args.literal_separator
    return SEPARATORS[args.separator_name]


def join_lines(text: str, args: argparse.Namespace) -> str:
    """将多行文本按指定分隔符合并为一行。"""
    lines = text.splitlines()
    if args.trim:
        lines = [line.strip() for line in lines]
    if not args.keep_empty:
        lines = [line for line in lines if line]
    return resolve_separator(args).join(lines)


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本行合并命令行工具")
    parser.add_argument("--text", help="待合并的多行文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    parser.add_argument(
        "--separator-name",
        choices=sorted(SEPARATORS),
        default="comma",
        help="命名分隔符，默认逗号",
    )
    parser.add_argument(
        "--literal-separator",
        help="字面量分隔符；指定后覆盖 --separator-name",
    )
    parser.add_argument("--trim", action="store_true", help="合并前去除行首尾空白")
    parser.add_argument("--keep-empty", action="store_true", help="保留空行；默认跳过空行")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    print(join_lines(read_text(arguments), arguments))
