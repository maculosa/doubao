#!/usr/bin/env python3
"""离线表格行筛选命令行工具。"""

import argparse
import csv
import io
import sys
from decimal import Decimal, InvalidOperation
from pathlib import Path

DELIMITERS = {
    "comma": ",",
    "tab": "\t",
    "pipe": "|",
}
TEXT_OPERATORS = {"equals", "contains", "starts-with", "ends-with"}
NUMERIC_OPERATORS = {"gt", "gte", "lt", "lte"}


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


def resolve_column(raw: str, header: list[str] | None) -> int:
    """解析列名或 1 开始的列号，返回 0 开始的列索引。"""
    if header is not None:
        normalized_header = [column.strip() for column in header]
        if raw not in normalized_header:
            print(f"Error: 表头中不存在列：{raw}", file=sys.stderr)
            raise SystemExit(1)
        return normalized_header.index(raw)

    if not raw.isdigit():
        print("Error: 非表头模式下列号必须是正整数", file=sys.stderr)
        raise SystemExit(1)

    index = int(raw)
    if index < 1:
        print("Error: 列号必须从 1 开始", file=sys.stderr)
        raise SystemExit(1)
    return index - 1


def matches(value: str, args: argparse.Namespace) -> bool:
    """判断当前单元格是否满足筛选条件。"""
    target = args.value

    if args.operator in NUMERIC_OPERATORS:
        try:
            current = Decimal(value.strip())
            wanted = Decimal(target)
        except InvalidOperation:
            print(f"Error: 数值比较无法解析：{value or '<空>'}", file=sys.stderr)
            raise SystemExit(1)

        if args.operator == "gt":
            return current > wanted
        if args.operator == "gte":
            return current >= wanted
        if args.operator == "lt":
            return current < wanted
        return current <= wanted

    left = value.casefold() if args.ignore_case else value
    right = target.casefold() if args.ignore_case else target

    if args.operator == "equals":
        return left == right
    if args.operator == "contains":
        return right in left
    if args.operator == "starts-with":
        return left.startswith(right)
    return left.endswith(right)


def filter_rows(text: str, args: argparse.Namespace) -> list[list[str]]:
    """读取表格并保留满足条件的行。"""
    delimiter = DELIMITERS[args.delimiter]
    reader = csv.reader(io.StringIO(text), delimiter=delimiter)
    rows = [row for row in reader if row or args.keep_empty]

    if not rows:
        print("Error: 输入表格为空", file=sys.stderr)
        raise SystemExit(1)

    header = rows[0] if args.header else None
    column = resolve_column(args.column, header)
    result: list[list[str]] = []

    if header is not None:
        result.append(header)

    for row in rows[1:] if header is not None else rows:
        value = row[column].strip() if column < len(row) else ""
        matched = matches(value, args)
        if args.invert:
            matched = not matched
        if matched:
            result.append(row)

    return result


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线表格行筛选命令行工具")
    parser.add_argument("--text", help="待筛选的 CSV、TSV 或管道分隔文本")
    parser.add_argument("--file", help="本地 UTF-8 表格文件路径")
    parser.add_argument("--column", required=True, help="表头模式填写列名，否则填写 1 开始的列号")
    parser.add_argument("--operator", choices=sorted(TEXT_OPERATORS | NUMERIC_OPERATORS), required=True, help="筛选条件")
    parser.add_argument("--value", required=True, help="用于比较的目标值")
    parser.add_argument("--header", action="store_true", help="将第一行作为表头，并按列名选择")
    parser.add_argument("--delimiter", choices=sorted(DELIMITERS), default="comma", help="输入分隔符，默认逗号")
    parser.add_argument("--ignore-case", action="store_true", help="文本比较时忽略大小写")
    parser.add_argument("--invert", action="store_true", help="反向排除满足条件的行")
    parser.add_argument("--keep-empty", action="store_true", help="保留空行；默认跳过空行")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    rows = filter_rows(read_text(arguments), arguments)

    output = io.StringIO()
    writer = csv.writer(output, delimiter=DELIMITERS[arguments.delimiter], lineterminator="\n")
    writer.writerows(rows)
    print(output.getvalue(), end="")
