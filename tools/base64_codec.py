#!/usr/bin/env python3
"""离线 Base64 编解码命令行工具。"""

import argparse
import base64
import binascii
import sys
from pathlib import Path


def read_source(args: argparse.Namespace) -> bytes:
    """读取命令行文本或本地文件输入。"""
    if args.file:
        return args.file.read_bytes()
    if args.input is None:
        raise ValueError("请提供待处理文本，或使用 --file 指定本地文件")
    return args.input.encode("utf-8")


def encode_source(data: bytes) -> str:
    """将原始字节编码为标准 Base64 文本。"""
    return base64.b64encode(data).decode("ascii")


def decode_source(data: bytes) -> bytes:
    """校验并解码标准 Base64 文本。"""
    return base64.b64decode(data, validate=True)


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线完成 Base64 编码与解码")
    subparsers = parser.add_subparsers(dest="command", required=True)

    encode_parser = subparsers.add_parser("encode", help="将文本或文件编码为 Base64")
    encode_parser.add_argument("input", nargs="?", help="待编码的 UTF-8 文本")
    encode_parser.add_argument("--file", type=Path, help="读取本地文件的原始字节")

    decode_parser = subparsers.add_parser("decode", help="将 Base64 文本解码为 UTF-8")
    decode_parser.add_argument("input", nargs="?", help="待解码的 Base64 文本")
    decode_parser.add_argument("--file", type=Path, help="读取本地 Base64 文本文件")
    return parser


def main() -> int:
    args = build_parser().parse_args()
    try:
        source = read_source(args)
        if args.command == "encode":
            print(encode_source(source))
            return 0

        decoded = decode_source(source)
        print(decoded.decode("utf-8"))
        return 0
    except (OSError, ValueError, UnicodeDecodeError, binascii.Error) as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
