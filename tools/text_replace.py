#!/usr/bin/env python3
"""离线文本字面量替换命令行工具。"""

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


def replace_text(text: str, args: argparse.Namespace) -> str:
    """按字面量查找并替换文本；特殊字符不会作为正则语法解析。"""
    if not args.find:
        print("Error: --find 不能为空", file=sys.stderr)
        raise SystemExit(1)

    if args.max < 0:
        print("Error: --max 不能小于 0；0 表示替换全部匹配", file=sys.stderr)
        raise SystemExit(1)

    flags = re.IGNORECASE if args.ignore_case else 0
    pattern = re.escape(args.find)
    replaced, _count = re.subn(
        pattern,
        lambda _match: args.replace,
        text,
        count=args.max,
        flags=flags,
    )
    return replaced


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本字面量替换命令行工具")
    parser.add_argument("--text", help="待替换的文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    parser.add_argument("--find", required=True, help="需要查找的字面量文本")
    parser.add_argument("--replace", default="", help="替换后的文本；默认为空字符串")
    parser.add_argument("--ignore-case", action="store_true", help="查找时忽略大小写")
    parser.add_argument("--max", type=int, default=0, help="最大替换次数；0 表示替换全部匹配")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    result = replace_text(read_text(arguments), arguments)
    print(result, end="")
