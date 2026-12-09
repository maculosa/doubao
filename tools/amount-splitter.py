#!/usr/bin/env python3
"""Split a bill among people with an optional tip and rounding residual."""
import argparse
import sys
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")


def money(value: Decimal) -> Decimal:
    return value.quantize(CENT, rounding=ROUND_HALF_UP)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="AA 分账小工具：按人数拆分账单，可选小费或服务费。")
    parser.add_argument("--total", required=True, type=Decimal, help="账单总额，例如 128.60")
    parser.add_argument("--people", required=True, type=int, help="分摊人数，至少为 1")
    parser.add_argument("--tip", type=Decimal, default=Decimal("0"), help="小费或服务费，默认 0")
    parser.add_argument("--names", nargs="*", help="可选人员姓名；顺序对应分摊份额，数量需与人数一致")
    args = parser.parse_args()

    if args.total < 0:
        parser.error("账单总额不能为负数")
    if args.tip < 0:
        parser.error("小费或服务费不能为负数")
    if args.people < 1:
        parser.error("分摊人数至少为 1")
    if args.names and len(args.names) != args.people:
        parser.error("姓名数量必须与分摊人数一致")
    return args


def main() -> int:
    args = parse_args()
    total = money(args.total + args.tip)
    names = args.names or [f"成员 {index + 1}" for index in range(args.people)]
    share = money(total / Decimal(args.people))
    residual = money(total - share * Decimal(args.people))

    print(f"账单总额: {total}")
    if args.tip > 0:
        print(f"小费/服务费: {money(args.tip)}")
    print(f"基础每人份额: {share}")

    for index, name in enumerate(names):
        amount = share + residual if index == len(names) - 1 else share
        note = f"（承担尾差 {residual}）" if residual != 0 and index == len(names) - 1 else ""
        print(f"- {name}: {amount}{note}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
