#!/usr/bin/env python3
"""离线表格列提取命令行工具。"""

import argparse
import csv
import io
import sys
from pathlib import Path

DELIMITERS = {
    "comma": ",",
    "tab": "\t",
    "pipe": "|",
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


def parse_columns(raw: str, header: list[str] | None) -> list[int]:
    """解析列选择参数，返回从 0 开始的列索引。"""
    names = [item.strip() for item in raw.split(",") if item.strip()]
    if not names:
        print("Error: --columns 至少需要提供一个列名或列号", file=sys.stderr)
        raise SystemExit(1)

    if header is not None:
        normalized_header = [column.strip() for column in header]
        selected: list[int] = []
        for name in names:
            if name not in normalized_header:
                print(f"Error: 表头中不存在列：{name}", file=sys.stderr)
                raise SystemExit(1)
            selected.append(normalized_header.index(name))
        return selected

    indices: list[int] = []
    for name in names:
        if not name.isdigit():
            print(f"Error: 非表头模式下列号必须是正整数：{name}", file=sys.stderr)
            raise SystemExit(1)
        index = int(name)
        if index < 1:
            print("Error: 列号必须从 1 开始", file=sys.stderr)
            raise SystemExit(1)
        indices.append(index - 1)
    return indices


def extract_rows(text: str, args: argparse.Namespace) -> list[list[str]]:
    """读取表格并提取指定列。"""
    delimiter = DELIMITERS[args.delimiter]
    reader = csv.reader(io.StringIO(text), delimiter=delimiter)
    rows = [row for row in reader if row or args.keep_empty]

    if not rows:
        print("Error: 输入表格为空", file=sys.stderr)
        raise SystemExit(1)

    header = rows[0] if args.header else None
    columns = parse_columns(args.columns, header)

    result: list[list[str]] = []
    if header is not None:
        result.append([header[index] for index in columns])

    for row in rows[1:] if header is not None else rows:
        selected_row: list[str] = []
        for index in columns:
            selected_row.append(row[index].strip() if index < len(row) else "")
        result.append(selected_row)

    return result


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线表格列提取命令行工具")
    parser.add_argument("--text", help="待处理的 CSV、TSV 或管道分隔文本")
    parser.add_argument("--file", help="本地 UTF-8 表格文件路径")
    parser.add_argument("--columns", required=True, help="要提取的列；表头模式填写列名，否则填写 1 开始的列号，逗号分隔")
    parser.add_argument("--header", action="store_true", help="将第一行作为表头，并按列名选择")
    parser.add_argument("--delimiter", choices=sorted(DELIMITERS), default="comma", help="输入分隔符，默认逗号")
    parser.add_argument("--tsv", action="store_true", help="输出使用制表符分隔；默认沿用输入分隔符")
    parser.add_argument("--keep-empty", action="store_true", help="保留空行；默认跳过空行")
    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    rows = extract_rows(read_text(arguments), arguments)
    output_delimiter = "\t" if arguments.tsv else DELIMITERS[arguments.delimiter]

    output = io.StringIO()
    writer = csv.writer(output, delimiter=output_delimiter, lineterminator="\n")
    writer.writerows(rows)
    print(output.getvalue(), end="")
