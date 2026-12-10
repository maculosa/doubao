#!/usr/bin/env python3
"""Count basic text statistics without third-party dependencies.

The tool supports either inline text or reading a UTF-8 file, and reports
characters, non-whitespace characters, words, lines and UTF-8 byte length.
"""

import argparse
import sys
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="统计文本字符、单词、行数和 UTF-8 字节数。"
    )
    parser.add_argument("text", nargs="?", help="直接输入的文本；与 --file 二选一")
    parser.add_argument("--file", type=Path, help="要统计的 UTF-8 文本文件路径")
    args = parser.parse_args()

    if args.file is None and args.text is None:
        parser.error("请提供位置参数文本，或使用 --file 指定文本文件")
    if args.file is not None and args.text is not None:
        parser.error("位置参数文本和 --file 不能同时使用")
    return args


def read_text(args: argparse.Namespace) -> str:
    if args.file is not None:
        return args.file.read_text(encoding="utf-8")
    return args.text or ""


def count_stats(text: str) -> dict[str, int]:
    """Return line, word, character and byte counts for the given text."""
    return {
        "lines": len(text.splitlines()),
        "words": len(text.split()),
        "characters": len(text),
        "non_whitespace": sum(1 for char in text if not char.isspace()),
        "utf8_bytes": len(text.encode("utf-8")),
    }


def main() -> int:
    args = parse_args()

    try:
        text = read_text(args)
    except OSError as exc:
        print(f"Error: 无法读取文件: {exc}", file=sys.stderr)
        return 1

    stats = count_stats(text)
    print(f"行数: {stats['lines']}")
    print(f"单词数: {stats['words']}")
    print(f"字符数: {stats['characters']}")
    print(f"非空白字符数: {stats['non_whitespace']}")
    print(f"UTF-8 字节数: {stats['utf8_bytes']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
