#!/usr/bin/env python3
"""离线数值汇总命令行工具。"""

import argparse
import json
import sys
from decimal import Decimal, InvalidOperation
from pathlib import Path

DELIMITERS = {
    "comma": ",",
    "newline": "\n",
    "space": None,
    "semicolon": ";",
    "tab": "\t",
}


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


def parse_numbers(text: str, args: argparse.Namespace) -> list[Decimal]:
    """把输入拆分并解析为 Decimal 数值列表。"""
    if args.delimiter == "space":
        parts = text.split()
    elif args.delimiter == "newline":
        parts = text.splitlines()
    else:
        delimiter = DELIMITERS[args.delimiter]
        parts = [
            token
            for line in text.splitlines()
            for token in line.split(delimiter)
        ]

    numbers: list[Decimal] = []
    invalid: list[str] = []

    for raw_token in parts:
        token = raw_token.strip()
        if not token:
            continue
        token = token.rstrip("%")
        try:
            numbers.append(Decimal(token))
        except InvalidOperation:
            invalid.append(raw_token.strip())

    if invalid and not args.skip_invalid:
        print(f"Error: 无法解析数值：{', '.join(invalid[:5])}", file=sys.stderr)
        raise SystemExit(1)

    if not numbers:
        print("Error: 未找到可统计的数值", file=sys.stderr)
        raise SystemExit(1)

    return numbers


def summarize(numbers: list[Decimal]) -> dict[str, object]:
    """计算数量、总和、平均值、中位数、最小值和最大值。"""
    ordered = sorted(numbers)
    count = len(ordered)
    total = sum(ordered, Decimal(0))
    average = total / Decimal(count)
    middle = count // 2

    if count % 2 == 1:
        median = ordered[middle]
    else:
        median = (ordered[middle - 1] + ordered[middle]) / Decimal(2)

    return {
        "count": count,
        "sum": format_decimal(total),
        "average": format_decimal(average),
        "median": format_decimal(median),
        "minimum": format_decimal(ordered[0]),
        "maximum": format_decimal(ordered[-1]),
    }


def format_decimal(value: Decimal) -> str:
    """去掉 Decimal 多余的末尾零，并保留可读数值。"""
    normalized = value.normalize()
    text = format(normalized, "f")
    return text if text != "-0" else "0"


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线数值汇总命令行工具")
    parser.add_argument("--text", help="待统计的数值文本，默认按逗号分隔")
    parser.add_argument("--file", help="本地 UTF-8 数值文件路径")
    parser.add_argument("--delimiter", choices=sorted(DELIMITERS), default="comma", help="数值分隔符，默认逗号")
    parser.add_argument("--skip-invalid", action="store_true", help="跳过无法解析的非数值内容")
    parser.add_argument("--json", action="store_true", help="以 JSON 输出统计结果")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    result = summarize(parse_numbers(read_text(arguments), arguments))

    if arguments.json:
        print(json.dumps(result, ensure_ascii=False))
    else:
        for key, value in result.items():
            print(f"{key}: {value}")
