#!/usr/bin/env python3
"""离线文本行排序命令行工具。"""

import argparse
import sys
from decimal import Decimal, InvalidOperation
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


def parse_number(line: str):
    """尝试把行内容解析为普通数值；失败时返回 None。"""
    try:
        return Decimal(line.strip())
    except InvalidOperation:
        return None


def sort_key(line: str, args: argparse.Namespace) -> tuple[object, object, str]:
    """生成排序键；数字行优先于非数字行。"""
    value = line.strip() if args.trim else line
    compare = value.casefold() if args.ignore_case else value

    if args.numeric:
        number = parse_number(value)
        if number is not None:
            return (0, number, compare)
        return (1, Decimal(0), compare)

    return (compare,)


def sort_lines(text: str, args: argparse.Namespace) -> list[str]:
    """按选项排序输入文本行。"""
    lines = text.splitlines()

    if not args.keep_empty:
        lines = [line for line in lines if line.strip()]

    if args.unique:
        seen: set[str] = set()
        unique_lines: list[str] = []
        for line in lines:
            key = line.strip() if args.trim else line
            if args.ignore_case:
                key = key.casefold()
            if key not in seen:
                seen.add(key)
                unique_lines.append(line)
        lines = unique_lines

    lines.sort(key=lambda line: sort_key(line, args), reverse=args.reverse)
    return lines


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本行排序命令行工具")
    parser.add_argument("--text", help="待排序的多行文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    parser.add_argument("--reverse", action="store_true", help="逆序输出")
    parser.add_argument("--ignore-case", action="store_true", help="比较时忽略大小写")
    parser.add_argument("--numeric", action="store_true", help="按数值大小排序")
    parser.add_argument("--unique", action="store_true", help="排序前去除重复行")
    parser.add_argument("--trim", action="store_true", help="排序和去重前去除行首尾空白")
    parser.add_argument("--keep-empty", action="store_true", help="保留空行；默认跳过空行")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    lines = sort_lines(read_text(arguments), arguments)
    print("\n".join(lines))
