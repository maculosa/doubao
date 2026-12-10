#!/usr/bin/env python3
"""生成只读清理报告：检查失效本地链接，并列出未被引用的候选文件。"""

import argparse
import os
import re
import sys
from pathlib import Path

LINK_RE = re.compile(r'(?:href|src)=["\']([^"\']+)["\']')
BACKTICK_RE = re.compile(r"`([^`]+)`")
FILE_TOKEN_RE = re.compile(r"[A-Za-z0-9_./-]+\.(?:py|html|js|md)")
SCAN_EXTENSIONS = {".py", ".html", ".js", ".md"}
SKIP_DIRS = {".git", "__pycache__", ".venv", "node_modules"}
ENTRY_FILES = {"README.md"}
SKIP_SCHEMES = ("http://", "https://", "mailto:", "data:", "#")


def read_text(path: Path) -> str:
    """读取 UTF-8 文本；无法解码时返回空字符串，避免报告流程中断。"""
    try:
        return path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        return ""


def normalize_target(source: Path, target: str, root: Path) -> Path | None:
    """把页面或文档中的链接解析为仓库内的规范路径；外部链接返回 None。"""
    target = target.split("#", 1)[0].split("?", 1)[0].strip()
    if not target or target.startswith(SKIP_SCHEMES):
        return None

    path = (source.parent / target).resolve()
    try:
        path.relative_to(root.resolve())
    except ValueError:
        return None
    return path


def add_reference(
    source: Path,
    target: str,
    root: Path,
    referenced_paths: set[str],
    referenced_names: set[str],
) -> bool:
    """记录一个有效本地引用；链接不存在时返回 False。"""
    path = normalize_target(source, target, root)
    if path is None:
        return True

    if not path.exists():
        return False

    relative = path.relative_to(root.resolve())
    referenced_paths.add(relative.as_posix())
    referenced_names.add(relative.name)
    return True


def collect_references(root: Path, sources: list[Path], broken: list[str]) -> tuple[set[str], set[str]]:
    """从指定入口文档中收集被引用的文件路径和文件名。"""
    referenced_paths: set[str] = set()
    referenced_names: set[str] = set()

    for source in sources:
        if not source.exists():
            continue
        text = read_text(source)
        source_relative = source.relative_to(root)

        for target in LINK_RE.findall(text):
            if not add_reference(source, target, root, referenced_paths, referenced_names):
                broken.append(f"{source_relative}: 链接目标不存在 `{target}`")

        for token in BACKTICK_RE.findall(text):
            for file_token in FILE_TOKEN_RE.findall(token):
                referenced_names.add(Path(file_token).name)

    return referenced_paths, referenced_names


def collect_candidates(root: Path, script_path: Path) -> list[Path]:
    """收集 tools/ 与 web/ 下可供清理复核的源码和页面文件。"""
    candidates: list[Path] = []
    for base_dir in (root / "tools", root / "web"):
        if not base_dir.exists():
            continue
        for dirpath, dirnames, filenames in os.walk(base_dir):
            dirnames[:] = [name for name in dirnames if name not in SKIP_DIRS]
            for filename in filenames:
                path = Path(dirpath) / filename
                if path.suffix in SCAN_EXTENSIONS and path != script_path:
                    candidates.append(path)
    return sorted(candidates)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="检查失效本地链接，并列出未被引用的候选文件；脚本不会删除任何文件"
    )
    parser.add_argument("--root", type=Path, help="仓库根目录；默认按脚本位置推断")
    args = parser.parse_args()

    root = (args.root or Path(__file__).resolve().parent.parent).resolve()
    script_path = Path(__file__).resolve()
    sources = [
        root / "README.md",
        root / "tools" / "README.md",
        root / "web" / "index.html",
        root / "web" / "checklist.html",
        root / "docs" / "roadmap.md",
        root / "docs" / "changelog.md",
    ]

    broken: list[str] = []
    referenced_paths, referenced_names = collect_references(root, sources, broken)
    candidates = collect_candidates(root, script_path)

    unreferenced: list[str] = []
    for path in candidates:
        if path.name in ENTRY_FILES:
            continue
        relative = path.relative_to(root)
        if relative.as_posix() not in referenced_paths and path.name not in referenced_names:
            unreferenced.append(relative.as_posix())

    if broken:
        for error in broken:
            print(f"Error: {error}", file=sys.stderr)
        return 1

    print(f"清理报告：已检查 {len(candidates)} 个 tools/ 与 web/ 候选文件，失效链接 0 个。")
    if unreferenced:
        print("以下文件未在入口文档中被引用，仅作为人工复核候选：")
        for path in unreferenced:
            print(f"- {path}")
        print("提示：本脚本只输出报告，不自动删除文件；确认无用途后再手动处理。")
    else:
        print("未发现未被入口文档引用的候选文件。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
