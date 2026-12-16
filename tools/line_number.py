#!/usr/bin/env python3
"""离线文本行编号命令行工具。"""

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


def number_lines(text: str, args: argparse.Namespace) -> list[str]:
    """为输入文本的每一行添加编号。"""
    lines = text.splitlines()
    if args.skip_empty:
        lines = [line for line in lines if line.strip()]

    if not lines:
        return []

    last_number = args.start + len(lines) - 1
    width = args.width or len(str(last_number))
    pad = max(1, width)
    return [
        f"{str(number).rjust(pad)}  {line}"
        for number, line in enumerate(lines, start=args.start)
    ]


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本行编号命令行工具")
    parser.add_argument("--text", help="待编号的文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    parser.add_argument("--start", type=int, default=1, help="起始编号，默认 1")
    parser.add_argument("--width", type=int, default=0, help="编号列宽度；0 表示按位数自动适配")
    parser.add_argument("--skip-empty", action="store_true", help="跳过空行；默认保留并编号空行")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    if arguments.start < 1:
        print("Error: --start 必须大于或等于 1", file=sys.stderr)
        raise SystemExit(1)
    if arguments.width < 0:
        print("Error: --width 不能小于 0", file=sys.stderr)
        raise SystemExit(1)

    lines = number_lines(read_text(arguments), arguments)
    print("\n".join(lines))
