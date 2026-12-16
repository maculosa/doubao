#!/usr/bin/env python3
"""离线文本拆分命令行工具。"""

import argparse
import json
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


def split_items(text: str, args: argparse.Namespace) -> list[str]:
    """按指定分隔符拆分文本，并可选清理空白与空条目。"""
    items = text.split(resolve_separator(args))
    if args.trim:
        items = [item.strip() for item in items]
    if not args.keep_empty:
        items = [item for item in items if item]
    return items


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本拆分命令行工具")
    parser.add_argument("--text", help="待拆分的文本")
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
    parser.add_argument("--trim", action="store_true", help="拆分后去除条目首尾空白")
    parser.add_argument("--keep-empty", action="store_true", help="保留空条目；默认跳过空条目")
    parser.add_argument("--json", action="store_true", help="以 JSON 数组输出拆分结果")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    items = split_items(read_text(arguments), arguments)
    if arguments.json:
        print(json.dumps(items, ensure_ascii=False))
    else:
        print("\n".join(items))
