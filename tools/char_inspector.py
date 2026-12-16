#!/usr/bin/env python3
"""离线 Unicode 字符信息命令行工具。"""

import argparse
import sys
import unicodedata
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


def inspect_characters(text: str) -> str:
    """输出每个字符的 Unicode 码位、十进制编码与字符名称。"""
    rows: list[str] = []
    for char in text:
        code_point = ord(char)
        name = unicodedata.name(char, "") or "<未命名字符>"
        rows.append(f"{char!r}\tU+{code_point:04X}\tDEC {code_point}\t{name}")
    return "\n".join(rows)


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线 Unicode 字符信息命令行工具")
    parser.add_argument("--text", help="待检查文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    print(inspect_characters(read_text(arguments)))
