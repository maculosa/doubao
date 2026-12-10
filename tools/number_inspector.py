#!/usr/bin/env python3
"""离线整数分析命令行工具：因数、质数、质因数分解、GCD 与 LCM。"""

import argparse
import math


def positive_int(value: str) -> int:
    """解析命令行参数，并要求输入为大于 0 的整数。"""
    try:
        number = int(value)
    except ValueError as exc:
        raise argparse.ArgumentTypeError("必须是整数") from exc
    if number <= 0:
        raise argparse.ArgumentTypeError("必须大于 0")
    return number


def divisors(number: int) -> list[int]:
    """返回正整数的全部因数，按从小到大排列。"""
    small: list[int] = []
    large: list[int] = []
    for divisor in range(1, math.isqrt(number) + 1):
        if number % divisor == 0:
            small.append(divisor)
            paired = number // divisor
            if paired != divisor:
                large.append(paired)
    return small + large[::-1]


def prime_factors(number: int) -> list[int]:
    """返回质因数分解结果，重复质因数按出现次数列出。"""
    factors: list[int] = []
    candidate = 2
    remaining = number

    while candidate * candidate <= remaining:
        while remaining % candidate == 0:
            factors.append(candidate)
            remaining //= candidate
        candidate += 1 if candidate == 2 else 2

    if remaining > 1:
        factors.append(remaining)
    return factors


def inspect(args: argparse.Namespace) -> None:
    """输出因数、质数判断和质因数分解。"""
    number = args.number
    factors = prime_factors(number)
    all_divisors = divisors(number)
    is_prime = len(all_divisors) == 2

    print(f"数字: {number}")
    print(f"是否质数: {'是' if is_prime else '否'}")
    print(f"因数: {', '.join(map(str, all_divisors))}")
    print(f"质因数分解: {' × '.join(map(str, factors)) if factors else '1'}")


def greatest_common_divisor(args: argparse.Namespace) -> None:
    """输出两个正整数的最大公约数。"""
    print(f"最大公约数: {math.gcd(args.a, args.b)}")


def least_common_multiple(args: argparse.Namespace) -> None:
    """输出两个正整数的最小公倍数。"""
    common = math.gcd(args.a, args.b)
    print(f"最小公倍数: {args.a * args.b // common}")


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线整数分析命令行工具")
    subparsers = parser.add_subparsers(dest="command", required=True)

    inspect_parser = subparsers.add_parser("inspect", help="分析因数、质数与质因数分解")
    inspect_parser.add_argument("number", type=positive_int)
    inspect_parser.set_defaults(func=inspect)

    gcd_parser = subparsers.add_parser("gcd", help="计算最大公约数")
    gcd_parser.add_argument("a", type=positive_int)
    gcd_parser.add_argument("b", type=positive_int)
    gcd_parser.set_defaults(func=greatest_common_divisor)

    lcm_parser = subparsers.add_parser("lcm", help="计算最小公倍数")
    lcm_parser.add_argument("a", type=positive_int)
    lcm_parser.add_argument("b", type=positive_int)
    lcm_parser.set_defaults(func=least_common_multiple)

    return parser


if __name__ == "__main__":
    arguments = build_parser().parse_args()
    arguments.func(arguments)
