#!/usr/bin/env python3
"""离线文本重复命令行工具。"""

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


def repeat_text(text: str, count: int) -> str:
    """将整段文本重复指定次数，每行一份。"""
    return "\n".join([text] * count)


def repeat_lines(text: str, count: int) -> str:
    """将输入中的每一行分别重复指定次数。"""
    repeated: list[str] = []
    for line in text.splitlines():
        repeated.extend([line] * count)
    return "\n".join(repeated)


def add_input_arguments(parser: argparse.ArgumentParser) -> None:
    """添加文本与文件输入参数。"""
    parser.add_argument("--text", help="待重复文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本重复命令行工具")
    subparsers = parser.add_subparsers(dest="command", required=True)

    modes = [
        ("text", "重复整段文本"),
        ("lines", "逐行重复"),
    ]

    for mode, help_text in modes:
        mode_parser = subparsers.add_parser(mode, help=help_text)
        add_input_arguments(mode_parser)
        mode_parser.add_argument("--count", type=int, required=True, help="重复次数，必须大于 0")
        mode_parser.set_defaults(mode=mode)

    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    if arguments.count <= 0:
        print("Error: --count 必须大于 0", file=sys.stderr)
        raise SystemExit(1)

    source = read_text(arguments)
    if arguments.mode == "text":
        result = repeat_text(source, arguments.count)
    else:
        result = repeat_lines(source, arguments.count)
    print(result)
