#!/usr/bin/env python3
"""Offline percentage calculator CLI.

Examples:
    python3 tools/percent_calculator.py of --number 240 --percent 15
    python3 tools/percent_calculator.py change --old 80 --new 100
    python3 tools/percent_calculator.py ratio --part 12 --whole 48
"""
import argparse
import sys
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP


def parse_number(value: str) -> Decimal:
    try:
        return Decimal(value)
    except InvalidOperation as exc:
        raise argparse.ArgumentTypeError(f"无效数字：{value}") from exc


def format_decimal(value: Decimal) -> str:
    rounded = value.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    return f"{rounded:f}"


def percentage_of(number: Decimal, percent: Decimal) -> str:
    result = number * percent / Decimal("100")
    return f"{format_decimal(percent)}% of {format_decimal(number)} = {format_decimal(result)}"


def percentage_change(old: Decimal, new: Decimal) -> str:
    if old == 0:
        raise argparse.ArgumentTypeError("计算变化率时，旧值不能为 0")
    change = (new - old) / old * Decimal("100")
    direction = "增长" if change >= 0 else "下降"
    return f"从 {format_decimal(old)} 到 {format_decimal(new)}：{direction} {format_decimal(abs(change))}%"


def part_ratio(part: Decimal, whole: Decimal) -> str:
    if whole == 0:
        raise argparse.ArgumentTypeError("计算占比时，整体数值不能为 0")
    ratio = part / whole * Decimal("100")
    return f"{format_decimal(part)} / {format_decimal(whole)} = {format_decimal(ratio)}%"


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="离线百分比计算命令行工具")
    subparsers = parser.add_subparsers(dest="mode", required=True)

    of_parser = subparsers.add_parser("of", help="计算某数值的百分之几")
    of_parser.add_argument("--number", type=parse_number, required=True, help="原始数值")
    of_parser.add_argument("--percent", type=parse_number, required=True, help="百分比")
    of_parser.set_defaults(handler=lambda args: percentage_of(args.number, args.percent))

    change_parser = subparsers.add_parser("change", help="计算新旧数值的变化率")
    change_parser.add_argument("--old", type=parse_number, required=True, help="旧值")
    change_parser.add_argument("--new", type=parse_number, required=True, help="新值")
    change_parser.set_defaults(handler=lambda args: percentage_change(args.old, args.new))

    ratio_parser = subparsers.add_parser("ratio", help="计算部分占整体的百分比")
    ratio_parser.add_argument("--part", type=parse_number, required=True, help="部分数值")
    ratio_parser.add_argument("--whole", type=parse_number, required=True, help="整体数值")
    ratio_parser.set_defaults(handler=lambda args: part_ratio(args.part, args.whole))

    return parser


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()
    try:
        print(args.handler(args))
    except argparse.ArgumentTypeError as exc:
        parser.error(str(exc))
    return 0


if __name__ == "__main__":
    sys.exit(main())
