#!/usr/bin/env python3
"""离线词频统计命令行工具：统计文本或本地 UTF-8 文件中的连续片段出现次数。"""

import argparse
import re
import sys
from collections import Counter
from pathlib import Path

TOKEN_RE = re.compile(r"[^\W_]+", re.UNICODE)


def read_source(args: argparse.Namespace) -> str:
    """读取命令行文本或本地 UTF-8 文本文件。"""
    if args.file:
        try:
            return Path(args.file).read_text(encoding="utf-8")
        except OSError as exc:
            print(f"Error: 无法读取文件: {exc}", file=sys.stderr)
            raise SystemExit(1)
    if args.text:
        return args.text

    print("Error: 请提供位置参数文本或 --file 本地文件", file=sys.stderr)
    raise SystemExit(1)


def count_tokens(text: str, args: argparse.Namespace) -> list[tuple[str, int]]:
    """统计连续字母、数字或汉字片段的出现次数。"""
    tokens = TOKEN_RE.findall(text)
    if not args.keep_case:
        tokens = [token.lower() for token in tokens]
    tokens = [token for token in tokens if len(token) >= args.min_length]

    counter = Counter(tokens)
    if args.sort == "alpha":
        return sorted(counter.items(), key=lambda item: item[0])
    return sorted(counter.items(), key=lambda item: (-item[1], item[0]))


def print_results(results: list[tuple[str, int]], top: int) -> None:
    """按编号输出统计结果。"""
    if not results:
        print("没有符合条件的文本片段。")
        return

    for index, (token, count) in enumerate(results[:top], start=1):
        print(f"{index}. {token}: {count}")


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线统计文本片段出现次数")
    parser.add_argument("text", nargs="?", help="直接输入的文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    parser.add_argument("--top", type=int, default=10, help="展示前 N 项，默认 10")
    parser.add_argument(
        "--min-length",
        type=int,
        default=1,
        help="文本片段最小长度，默认 1",
    )
    parser.add_argument(
        "--keep-case",
        action="store_true",
        help="保留原始大小写；默认忽略大小写",
    )
    parser.add_argument(
        "--sort",
        choices=["count", "alpha"],
        default="count",
        help="排序方式：按出现次数或片段名称",
    )
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    if arguments.top < 1:
        print("Error: --top 必须大于 0", file=sys.stderr)
        sys.exit(1)
    if arguments.min_length < 0:
        print("Error: --min-length 不能小于 0", file=sys.stderr)
        sys.exit(1)

    results = count_tokens(read_source(arguments), arguments)
    print_results(results, arguments.top)
