#!/usr/bin/env python3
"""离线 JSON 格式化命令行工具。"""

import argparse
import json
import sys
from pathlib import Path


def read_input(args: argparse.Namespace) -> str:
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


def parse_json(text: str) -> object:
    """解析 JSON 文本，解析失败时返回明确错误。"""
    try:
        return json.loads(text)
    except json.JSONDecodeError as exc:
        print(f"Error: JSON 解析失败: {exc}", file=sys.stderr)
        raise SystemExit(1)


def add_input_arguments(parser: argparse.ArgumentParser) -> None:
    """添加文本与文件输入参数。"""
    parser.add_argument("--text", help="待处理的 JSON 文本")
    parser.add_argument("--file", help="本地 UTF-8 JSON 文件路径")


def add_sort_argument(parser: argparse.ArgumentParser) -> None:
    """添加按键名排序参数。"""
    parser.add_argument("--sort-keys", action="store_true", help="按对象键名排序")


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线 JSON 格式化、压缩与校验命令行工具")
    subparsers = parser.add_subparsers(dest="command", required=True)

    format_parser = subparsers.add_parser("format", help="格式化并缩进输出 JSON")
    add_input_arguments(format_parser)
    add_sort_argument(format_parser)
    format_parser.add_argument("--indent", type=int, choices=[0, 2, 4], default=2, help="缩进空格数")

    minify_parser = subparsers.add_parser("minify", help="压缩为单行 JSON")
    add_input_arguments(minify_parser)
    add_sort_argument(minify_parser)

    validate_parser = subparsers.add_parser("validate", help="仅校验 JSON 是否合法")
    add_input_arguments(validate_parser)

    return parser


def main() -> None:
    arguments = build_parser().parse_args()
    data = parse_json(read_input(arguments))

    if arguments.command == "validate":
        print("JSON 有效")
        return

    if arguments.command == "minify":
        print(json.dumps(data, ensure_ascii=False, separators=(",", ":"), sort_keys=arguments.sort_keys))
        return

    print(json.dumps(data, ensure_ascii=False, indent=arguments.indent, sort_keys=arguments.sort_keys))


if __name__ == "__main__":
    main()
