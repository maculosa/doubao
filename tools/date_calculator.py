#!/usr/bin/env python3
"""离线日期计算命令行工具：日期差、日期偏移和年龄计算。"""

import argparse
import calendar
import sys
from datetime import date, timedelta


def parse_date(value: str) -> date:
    """解析 YYYY-MM-DD 格式的日期，并给出明确报错。"""
    try:
        return date.fromisoformat(value)
    except ValueError as exc:
        raise argparse.ArgumentTypeError("日期格式应为 YYYY-MM-DD，例如 2026-12-10") from exc


def parse_days(value: str) -> int:
    """解析可正可负的偏移天数。"""
    try:
        return int(value)
    except ValueError as exc:
        raise argparse.ArgumentTypeError("偏移天数必须是整数") from exc


def diff_dates(args: argparse.Namespace) -> None:
    """输出两个日期之间相差的绝对天数。"""
    delta = abs((args.b - args.a).days)
    weeks, remaining_days = divmod(delta, 7)
    print(f"相差天数: {delta}")
    if weeks:
        print(f"约 {weeks} 周 {remaining_days} 天")


def add_days(args: argparse.Namespace) -> None:
    """输出日期加上指定天数后的结果。"""
    result = args.date + timedelta(days=args.days)
    print(f"结果日期: {result.isoformat()}")


def calculate_age(args: argparse.Namespace) -> None:
    """按年月日计算到指定日期为止的年龄。"""
    today = args.today or date.today()
    birthday = args.birthday

    if birthday > today:
        print("Error: 生日日期不能晚于参考日期", file=sys.stderr)
        raise SystemExit(1)

    years = today.year - birthday.year
    months = today.month - birthday.month
    days = today.day - birthday.day

    if days < 0:
        previous_month = today.month - 1 or 12
        previous_year = today.year if today.month > 1 else today.year - 1
        days_in_previous_month = calendar.monthrange(previous_year, previous_month)[1]
        days += days_in_previous_month
        months -= 1

    if months < 0:
        months += 12
        years -= 1

    print(f"年龄: {years} 岁 {months} 个月 {days} 天")


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线日期计算命令行工具")
    subparsers = parser.add_subparsers(dest="command", required=True)

    diff_parser = subparsers.add_parser("diff", help="计算两个日期相差的天数")
    diff_parser.add_argument("a", type=parse_date, help="开始日期，格式 YYYY-MM-DD")
    diff_parser.add_argument("b", type=parse_date, help="结束日期，格式 YYYY-MM-DD")
    diff_parser.set_defaults(func=diff_dates)

    add_parser = subparsers.add_parser("add", help="计算日期偏移指定天数后的结果")
    add_parser.add_argument("date", type=parse_date, help="基准日期，格式 YYYY-MM-DD")
    add_parser.add_argument("days", type=parse_days, help="偏移天数，负数表示向前")
    add_parser.set_defaults(func=add_days)

    age_parser = subparsers.add_parser("age", help="按年月日计算年龄")
    age_parser.add_argument("birthday", type=parse_date, help="出生日期，格式 YYYY-MM-DD")
    age_parser.add_argument("--today", type=parse_date, help="参考日期；默认使用系统当天日期")
    age_parser.set_defaults(func=calculate_age)

    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    arguments.func(arguments)
