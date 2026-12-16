#!/usr/bin/env python3
"""离线摘要计算命令行工具：文本或本地文件的哈希校验值。"""

import argparse
import hashlib
import sys
from pathlib import Path

ALGORITHMS = ("sha256", "sha1", "md5")
CHUNK_SIZE = 64 * 1024


def digest_text(text: str, algorithm: str) -> str:
    """计算 UTF-8 文本的摘要值。"""
    digest = hashlib.new(algorithm)
    digest.update(text.encode("utf-8"))
    return digest.hexdigest()


def digest_file(file_path: Path, algorithm: str) -> str:
    """分块读取本地文件并计算摘要值。"""
    digest = hashlib.new(algorithm)
    with file_path.open("rb") as file_obj:
        for chunk in iter(lambda: file_obj.read(CHUNK_SIZE), b""):
            digest.update(chunk)
    return digest.hexdigest()


def handle_text(args: argparse.Namespace) -> None:
    """输出命令行文本的摘要值。"""
    print(digest_text(args.text, args.algorithm))


def handle_file(args: argparse.Namespace) -> None:
    """输出本地文件的摘要值。"""
    file_path = Path(args.file)
    if not file_path.exists():
        print(f"Error: 文件不存在：{file_path}", file=sys.stderr)
        raise SystemExit(1)
    if not file_path.is_file():
        print(f"Error: 不是普通文件：{file_path}", file=sys.stderr)
        raise SystemExit(1)
    try:
        print(digest_file(file_path, args.algorithm))
    except OSError as exc:
        print(f"Error: 文件不可读：{file_path}（{exc}）", file=sys.stderr)
        raise SystemExit(1)


def add_algorithm_argument(parser: argparse.ArgumentParser) -> None:
    """添加摘要算法参数。"""
    parser.add_argument(
        "--algorithm",
        choices=ALGORITHMS,
        default="sha256",
        help="摘要算法，默认使用 sha256",
    )


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线计算文本或文件的哈希校验值")
    subparsers = parser.add_subparsers(dest="command", required=True)

    text_parser = subparsers.add_parser("text", help="计算命令行文本的摘要值")
    text_parser.add_argument("text", help="需要计算摘要的 UTF-8 文本")
    add_algorithm_argument(text_parser)
    text_parser.set_defaults(func=handle_text)

    file_parser = subparsers.add_parser("file", help="计算本地文件的摘要值")
    file_parser.add_argument("file", help="本地文件路径")
    add_algorithm_argument(file_parser)
    file_parser.set_defaults(func=handle_file)

    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    arguments.func(arguments)
