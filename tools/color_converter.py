#!/usr/bin/env python3
"""离线颜色格式转换命令行工具：HEX、RGB 与 HSL 互转。"""

import argparse
import colorsys
import re
import sys
from typing import Sequence

HEX_RE = re.compile(r"^#?([0-9a-fA-F]{6})$")


def clamp(value: float, low: float, high: float, label: str) -> float:
    """校验数值落在指定区间内。"""
    if not low <= value <= high:
        raise ValueError(f"{label} 必须在 {low} 到 {high} 之间")
    return value


def parse_hex(value: str) -> tuple[int, int, int]:
    """解析六位 HEX 颜色为 RGB 整数。"""
    match = HEX_RE.match(value.strip())
    if not match:
        raise ValueError("HEX 颜色格式应为 #RRGGBB 或 RRGGBB")
    raw = match.group(1)
    return tuple(int(raw[index:index + 2], 16) for index in (0, 2, 4))


def rgb_to_hex(rgb: Sequence[int]) -> str:
    """将 RGB 整数转换为小写六位 HEX。"""
    return "#{:02x}{:02x}{:02x}".format(*rgb)


def rgb_to_hsl(rgb: Sequence[int]) -> tuple[int, int, int]:
    """将 RGB 转换为 HSL，H/S/L 分别为 0-360、0-100、0-100。"""
    red, green, blue = (channel / 255 for channel in rgb)
    hue, lightness, saturation = colorsys.rgb_to_hls(red, green, blue)
    return (
        round(hue * 360),
        round(saturation * 100),
        round(lightness * 100),
    )


def hsl_to_rgb(hsl: Sequence[float]) -> tuple[int, int, int]:
    """将 HSL 转换为 RGB 整数。"""
    hue, saturation, lightness = hsl
    red, green, blue = colorsys.hls_to_rgb(
        hue / 360, lightness / 100, saturation / 100
    )
    return tuple(round(channel * 255) for channel in (red, green, blue))


def parse_rgb(args: argparse.Namespace) -> tuple[int, int, int]:
    """解析命令行 RGB 参数。"""
    red = clamp(args.r, 0, 255, "R")
    green = clamp(args.g, 0, 255, "G")
    blue = clamp(args.b, 0, 255, "B")
    return int(red), int(green), int(blue)


def parse_hsl(args: argparse.Namespace) -> tuple[float, float, float]:
    """解析命令行 HSL 参数。"""
    hue = round(clamp(args.h, 0, 360, "H"))
    saturation = round(clamp(args.s, 0, 100, "S"))
    lightness = round(clamp(args.l, 0, 100, "L"))
    return hue, saturation, lightness


def print_rgb(rgb: Sequence[int]) -> None:
    """输出 RGB 结果。"""
    print(f"RGB: rgb({rgb[0]}, {rgb[1]}, {rgb[2]})")


def print_hsl(hsl: Sequence[float]) -> None:
    """输出 HSL 结果。"""
    print(f"HSL: hsl({hsl[0]}, {hsl[1]}%, {hsl[2]}%)")


def build_parser() -> argparse.ArgumentParser:
    """构建命令行参数解析器。"""
    parser = argparse.ArgumentParser(description="离线完成 HEX、RGB 与 HSL 颜色转换")
    subparsers = parser.add_subparsers(dest="command", required=True)

    hex_parser = subparsers.add_parser("hex", help="从 HEX 转换为 RGB 与 HSL")
    hex_parser.add_argument("value", help="六位 HEX 颜色，例如 #7c3aed")

    rgb_parser = subparsers.add_parser("rgb", help="从 RGB 转换为 HEX 与 HSL")
    rgb_parser.add_argument("--r", type=float, required=True, help="红色通道 0-255")
    rgb_parser.add_argument("--g", type=float, required=True, help="绿色通道 0-255")
    rgb_parser.add_argument("--b", type=float, required=True, help="蓝色通道 0-255")

    hsl_parser = subparsers.add_parser("hsl", help="从 HSL 转换为 RGB 与 HEX")
    hsl_parser.add_argument("--h", type=float, required=True, help="色相 0-360")
    hsl_parser.add_argument("--s", type=float, required=True, help="饱和度 0-100")
    hsl_parser.add_argument("--l", type=float, required=True, help="亮度 0-100")
    return parser


def main() -> int:
    args = build_parser().parse_args()
    try:
        if args.command == "hex":
            rgb = parse_hex(args.value)
            print(f"HEX: {rgb_to_hex(rgb)}")
            print_rgb(rgb)
            print_hsl(rgb_to_hsl(rgb))
            return 0

        if args.command == "rgb":
            rgb = parse_rgb(args)
            print_rgb(rgb)
            print(f"HEX: {rgb_to_hex(rgb)}")
            print_hsl(rgb_to_hsl(rgb))
            return 0

        hsl = parse_hsl(args)
        rgb = hsl_to_rgb(hsl)
        print_hsl(hsl)
        print_rgb(rgb)
        print(f"HEX: {rgb_to_hex(rgb)}")
        return 0
    except ValueError as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
