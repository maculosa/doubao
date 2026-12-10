#!/usr/bin/env python3
"""Convert a number between binary, octal, decimal and hexadecimal bases."""

import argparse
import sys

BASE_ALIASES = {
    "binary": 2,
    "bin": 2,
    "octal": 8,
    "oct": 8,
    "decimal": 10,
    "dec": 10,
    "hexadecimal": 16,
    "hex": 16,
}

BASE_NAMES = {2: "binary", 8: "octal", 10: "decimal", 16: "hexadecimal"}


def parse_base(value: str) -> int:
    base = BASE_ALIASES.get(value.lower())
    if base is None:
        raise ValueError("base must be binary/bin, octal/oct, decimal/dec, or hexadecimal/hex")
    return base


def format_number(value: int, base: int) -> str:
    if base == 2:
        return bin(value)[2:]
    if base == 8:
        return oct(value)[2:]
    if base == 16:
        return hex(value)[2:].lower()
    return str(value)


def main() -> int:
    parser = argparse.ArgumentParser(description="Convert a number between common number bases.")
    parser.add_argument("number", help="Number in the source base, for example 255, 1010, or ff")
    parser.add_argument("--from", dest="source", default="decimal", help="Source base: binary, octal, decimal, hexadecimal")
    parser.add_argument("--to", dest="target", default="binary", help="Target base: binary, octal, decimal, hexadecimal")
    args = parser.parse_args()

    try:
        source_base = parse_base(args.source)
        target_base = parse_base(args.target)
        value = int(args.number, source_base)
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1

    result = format_number(value, target_base)
    print(f"{args.number} ({BASE_NAMES[source_base]}) = {result} ({BASE_NAMES[target_base]})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
