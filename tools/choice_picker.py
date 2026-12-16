#!/usr/bin/env python3
"""离线随机选择命令行工具：单选、不重复抽样和打乱顺序。"""

import argparse
import random
import sys
from pathlib import Path


def load_items(args: argparse.Namespace) -> list[str]:
    """从命令行列表或本地文本文件读取候选项，忽略空白项。"""
    items: list[str] = []

    if args.file:
        file_path = Path(args.file)
        try:
            lines = file_path.read_text(encoding="utf-8").splitlines()
        except OSError as exc:
            print(f"Error: 无法读取文件: {exc}", file=sys.stderr)
            raise SystemExit(1)
        for line in lines:
            item = line.strip()
            if item:
                items.append(item)

    if args.items:
        for item in args.items.split(","):
            item = item.strip()
            if item:
                items.append(item)

    if not items:
        print("Error: 至少提供一个候选项，可使用 --items 或 --file", file=sys.stderr)
        raise SystemExit(1)

    return items


def print_items(items: list[str]) -> None:
    """按编号输出结果。"""
    for index, item in enumerate(items, start=1):
        print(f"{index}. {item}")


def pick_item(args: argparse.Namespace) -> None:
    """随机选择一个候选项。"""
    rng = random.Random(args.seed)
    print(rng.choice(load_items(args)))


def sample_items(args: argparse.Namespace) -> None:
    """随机抽取指定数量的不重复候选项。"""
    items = load_items(args)
    if args.count < 1:
        print("Error: 抽样数量必须大于 0", file=sys.stderr)
        raise SystemExit(1)
    if args.count > len(items):
        print("Error: 抽样数量不能超过候选项数量", file=sys.stderr)
        raise SystemExit(1)

    rng = random.Random(args.seed)
    print_items(rng.sample(items, args.count))


def shuffle_items(args: argparse.Namespace) -> None:
    """输出打乱顺序后的候选项。"""
    items = load_items(args)
    rng = random.Random(args.seed)
    rng.shuffle(items)
    print_items(items)


def add_common_arguments(parser: argparse.ArgumentParser) -> None:
    """添加所有子命令共用的候选项与随机种子参数。"""
    parser.add_argument("--items", help="逗号分隔的候选项，例如：早饭,午饭,晚饭")
    parser.add_argument("--file", help="本地文本文件路径，每行一个候选项")
    parser.add_argument("--seed", type=int, help="随机种子；指定后结果可复现")


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线随机选择命令行工具")
    subparsers = parser.add_subparsers(dest="command", required=True)

    pick_parser = subparsers.add_parser("pick", help="随机选择一个候选项")
    add_common_arguments(pick_parser)
    pick_parser.set_defaults(func=pick_item)

    sample_parser = subparsers.add_parser("sample", help="随机抽取不重复的候选项")
    add_common_arguments(sample_parser)
    sample_parser.add_argument("--count", type=int, required=True, help="抽取数量")
    sample_parser.set_defaults(func=sample_items)

    shuffle_parser = subparsers.add_parser("shuffle", help="打乱候选项顺序")
    add_common_arguments(shuffle_parser)
    shuffle_parser.set_defaults(func=shuffle_items)

    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    arguments.func(arguments)
