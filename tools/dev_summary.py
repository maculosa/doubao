#!/usr/bin/env python3
"""Summarize repository tool inventory and recent development records."""

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Dict, List, Optional


def resolve_root(provided_root: Optional[str]) -> Path:
    """Return the repository root, inferred from the script location when omitted."""
    if provided_root:
        return Path(provided_root).resolve()
    return Path(__file__).resolve().parent.parent


def collect_files(root: Path) -> List[str]:
    """Collect browser tools, Python CLIs and web entry files under the repository."""
    tools_dir = root / "tools"
    web_dir = root / "web"
    files: List[Path] = []

    if tools_dir.exists():
        files.extend(sorted(tools_dir.glob("*.py")))
        files.extend(sorted(tools_dir.glob("*.html")))
    if web_dir.exists():
        files.extend(sorted(web_dir.glob("*.html")))
        files.extend(sorted(web_dir.glob("*.js")))

    return [path.relative_to(root).as_posix() for path in files if path.is_file()]


def read_recent_changes(root: Path, limit: int) -> List[Dict[str, List[str]]]:
    """Read recent changelog sections without modifying the changelog file."""
    changelog = root / "docs" / "changelog.md"
    if not changelog.exists():
        return []

    text = changelog.read_text(encoding="utf-8")
    sections = [section for section in re.split(r"\n## ", text) if section.strip()]
    entries: List[Dict[str, List[str]]] = []

    for section in sections[-limit:]:
        title, _, body = section.partition("\n")
        title = title.strip()
        if title.startswith("#"):
            continue
        bullets = [line[2:].strip() for line in body.splitlines() if line.startswith("- ")]
        entries.append({"date": title, "changes": bullets})

    return entries


def main() -> None:
    parser = argparse.ArgumentParser(description="汇总 doubao 仓库工具清单与最近开发记录。")
    parser.add_argument("--root", help="仓库根目录；默认按脚本位置推断。")
    parser.add_argument("--limit", type=int, default=3, help="展示最近几条变更记录。")
    parser.add_argument("--json", action="store_true", help="以 JSON 格式输出报告。")
    args = parser.parse_args()

    if args.limit < 1:
        print("Error: --limit 必须大于 0", file=sys.stderr)
        raise SystemExit(1)

    root = resolve_root(args.root)
    files = collect_files(root)
    by_type: Dict[str, int] = {}
    for file_path in files:
        suffix = Path(file_path).suffix or "other"
        by_type[suffix] = by_type.get(suffix, 0) + 1

    report = {
        "root": str(root),
        "file_count": len(files),
        "by_type": by_type,
        "files": files,
        "recent_changes": read_recent_changes(root, args.limit),
    }

    if args.json:
        print(json.dumps(report, ensure_ascii=False, indent=2))
        return

    print(f"仓库工具清单：{report['file_count']} 个文件")
    for suffix, count in sorted(by_type.items()):
        print(f"- {suffix}: {count}")

    print("\n最近开发记录：")
    for entry in report["recent_changes"]:
        print(f"\n{entry['date']}")
        for change in entry["changes"]:
            print(f"- {change}")


if __name__ == "__main__":
    main()
