#!/usr/bin/env python3
"""离线 Unix 时间戳转换命令行工具。"""

import argparse
import sys
from datetime import datetime, timezone


def parse_timestamp(value: str) -> float:
    """解析 Unix 时间戳，允许秒或毫秒输入。"""
    try:
        return float(value)
    except ValueError as exc:
        raise argparse.ArgumentTypeError("时间戳必须是数字") from exc


def parse_iso_datetime(value: str) -> datetime:
    """解析日期或 ISO 日期时间字符串。"""
    try:
        return datetime.fromisoformat(value)
    except ValueError as exc:
        raise argparse.ArgumentTypeError("日期格式应为 YYYY-MM-DD 或 ISO 日期时间，例如 2026-12-11 09:30:00") from exc


def from_epoch(args: argparse.Namespace) -> None:
    """将 Unix 时间戳转换为 UTC 与本地时间。"""
    timestamp = args.timestamp
    if args.unit == "milliseconds":
        timestamp = timestamp / 1000

    try:
        utc_time = datetime.fromtimestamp(timestamp, timezone.utc)
    except (OverflowError, OSError, ValueError) as exc:
        print("Error: 时间戳超出可转换范围", file=sys.stderr)
        raise SystemExit(1) from exc

    local_time = utc_time.astimezone()
    print(f"Unix 时间戳: {timestamp:g}")
    print(f"UTC: {utc_time.isoformat()}")
    print(f"本地时间: {local_time.isoformat()}")


def to_epoch(args: argparse.Namespace) -> None:
    """将日期或 ISO 日期时间转换为 Unix 时间戳（秒）。"""
    moment = args.time
    local_tz = datetime.now().astimezone().tzinfo

    if args.utc:
        moment = moment.replace(tzinfo=timezone.utc)
    elif moment.tzinfo is None:
        moment = moment.replace(tzinfo=local_tz)

    print(f"Unix 时间戳: {int(moment.timestamp())}")


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线 Unix 时间戳转换命令行工具")
    subparsers = parser.add_subparsers(dest="command", required=True)

    from_parser = subparsers.add_parser("from-time", help="将时间戳转换为日期时间")
    from_parser.add_argument("timestamp", type=parse_timestamp, help="Unix 时间戳")
    from_parser.add_argument("--unit", choices=["seconds", "milliseconds"], default="seconds", help="时间戳单位")
    from_parser.set_defaults(func=from_epoch)

    to_parser = subparsers.add_parser("to-time", help="将日期时间转换为时间戳")
    to_parser.add_argument("time", type=parse_iso_datetime, help="日期或 ISO 日期时间")
    to_parser.add_argument("--utc", action="store_true", help="按 UTC 解析；默认按本地时区解析")
    to_parser.set_defaults(func=to_epoch)

    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    arguments.func(arguments)
