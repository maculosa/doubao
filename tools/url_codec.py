#!/usr/bin/env python3
"""离线 URL 百分号编解码命令行工具。"""

import argparse
import sys
from pathlib import Path
from urllib.parse import quote, unquote


def read_text(args: argparse.Namespace) -> str:
    """从命令行文本或本地 UTF-8 文件读取输入。"""
    if args.file:
        try:
            return Path(args.file).read_text(encoding="utf-8")
        except OSError as exc:
            print(f"Error: 无法读取文件: {exc}", file=sys.stderr)
            raise SystemExit(1)

    if args.input is not None:
        return args.input

    print("Error: 请提供待处理文本，或使用 --file 指定本地文件", file=sys.stderr)
    raise SystemExit(1)


def encode(args: argparse.Namespace) -> None:
    """对文本执行百分号编码。"""
    text = read_text(args)
    print(quote(text, safe=args.safe))


def decode(args: argparse.Namespace) -> None:
    """对百分号编码文本执行解码。"""
    text = read_text(args)
    print(unquote(text))


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线 URL 百分号编解码命令行工具")
    subparsers = parser.add_subparsers(dest="command", required=True)

    encode_parser = subparsers.add_parser("encode", help="百分号编码文本")
    encode_parser.add_argument("input", nargs="?", help="待编码的 UTF-8 文本")
    encode_parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    encode_parser.add_argument("--safe", default="", help="编码时保留不转义的字符，例如 /")
    encode_parser.set_defaults(func=encode)

    decode_parser = subparsers.add_parser("decode", help="百分号解码文本")
    decode_parser.add_argument("input", nargs="?", help="待解码的百分号编码文本")
    decode_parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    decode_parser.set_defaults(func=decode)

    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    arguments.func(arguments)
