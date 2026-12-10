#!/usr/bin/env python3
"""离线 UUID v4 生成命令行工具。"""

import argparse
import sys
import uuid

MAX_COUNT = 100


def generate_identifier(args: argparse.Namespace) -> str:
    """按参数生成一个 UUID v4 标识。"""
    identifier = uuid.uuid4().hex if args.no_hyphens else str(uuid.uuid4())
    if args.uppercase:
        identifier = identifier.upper()
    return identifier


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线生成 UUID v4 标识")
    parser.add_argument(
        "--count",
        type=int,
        default=1,
        help=f"生成数量，范围 1 到 {MAX_COUNT}，默认 1",
    )
    parser.add_argument("--uppercase", action="store_true", help="输出大写形式")
    parser.add_argument(
        "--no-hyphens",
        action="store_true",
        help="去掉连字符，输出 32 位十六进制字符串",
    )
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    if not 1 <= arguments.count <= MAX_COUNT:
        print(f"Error: --count 必须在 1 到 {MAX_COUNT} 之间", file=sys.stderr)
        sys.exit(1)

    for _ in range(arguments.count):
        print(generate_identifier(arguments))
