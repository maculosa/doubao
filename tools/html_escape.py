#!/usr/bin/env python3
"""离线 HTML 实体转义与还原命令行工具。"""

import argparse
import html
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


def transform(text: str, mode: str) -> str:
    """转义 HTML 特殊字符，或还原 HTML 实体。"""
    if mode == "escape":
        return html.escape(text, quote=True)
    if mode == "unescape":
        return html.unescape(text)
    raise ValueError(f"未知处理模式: {mode}")


def add_input_arguments(parser: argparse.ArgumentParser) -> None:
    """添加文本与文件输入参数。"""
    parser.add_argument("--text", help="待处理文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线 HTML 实体转义与还原命令行工具")
    subparsers = parser.add_subparsers(dest="command", required=True)

    modes = [
        ("escape", "转义 HTML 特殊字符"),
        ("unescape", "还原 HTML 实体"),
    ]

    for mode, help_text in modes:
        mode_parser = subparsers.add_parser(mode, help=help_text)
        add_input_arguments(mode_parser)
        mode_parser.set_defaults(mode=mode)

    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    print(transform(read_text(arguments), arguments.mode))
