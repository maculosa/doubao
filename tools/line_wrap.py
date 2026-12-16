#!/usr/bin/env python3
"""离线文本行换行命令行工具。"""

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


def split_long_word(word: str, width: int, indent: str) -> list[str]:
    """把超过行宽的单词按字符拆成多行。"""
    limit = max(1, width - len(indent))
    chunks: list[str] = []
    remaining = word
    while remaining:
        chunks.append(indent + remaining[:limit])
        remaining = remaining[limit:]
    return chunks


def wrap_line(line: str, width: int, indent: str) -> list[str]:
    """按指定宽度换行一行文本；优先在空格处断开。"""
    if not line.strip():
        return []

    words = line.split()
    wrapped: list[str] = []
    current = ""

    for word in words:
        candidate = word if not current else f"{current} {word}"
        if len(indent + candidate) <= width:
            current = candidate
            continue

        if current:
            wrapped.append(indent + current)

        if len(indent + word) <= width:
            current = word
        else:
            chunks = split_long_word(word, width, indent)
            wrapped.extend(chunks[:-1])
            current = chunks[-1][len(indent):]

    if current:
        wrapped.append(indent + current)
    return wrapped


def wrap_text(text: str, args: argparse.Namespace) -> list[str]:
    """逐行换行输入文本。"""
    output: list[str] = []
    for line in text.splitlines():
        if not line.strip() and not args.keep_empty:
            continue
        output.extend(wrap_line(line, args.width, args.indent))
    return output


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线文本行换行命令行工具")
    parser.add_argument("--text", help="待换行的文本")
    parser.add_argument("--file", help="本地 UTF-8 文本文件路径")
    parser.add_argument("--width", type=int, default=80, help="每行最大字符宽度，默认 80")
    parser.add_argument("--indent", default="", help="每行开头的缩进文本")
    parser.add_argument("--keep-empty", action="store_true", help="保留空行；默认跳过空行")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    if arguments.width < 1:
        print("Error: --width 必须大于 0", file=sys.stderr)
        raise SystemExit(1)
    if len(arguments.indent) >= arguments.width:
        print("Error: 缩进长度不能达到或超过行宽", file=sys.stderr)
        raise SystemExit(1)

    lines = wrap_text(read_text(arguments), arguments)
    print("\n".join(lines))
