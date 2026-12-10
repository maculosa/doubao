#!/usr/bin/env python3
"""校验工具文档引用、文件存在性和 Python 脚本基础完整性。"""

import argparse
import ast
import re
import sys
from pathlib import Path

REFERENCE_RE = re.compile(r"`([^`]+\.(?:py|html))`")


def referenced_files(tools_dir: Path) -> list[Path]:
    """从 tools/README.md 提取去重后的 HTML 与 Python 工具文件名。"""
    readme = tools_dir / "README.md"
    names: list[str] = []
    for match in REFERENCE_RE.finditer(readme.read_text(encoding="utf-8")):
        name = Path(match.group(1)).name
        if name not in names:
            names.append(name)
    return [tools_dir / name for name in names]


def check_python(path: Path, root: Path, errors: list[str]) -> None:
    """检查 Python 脚本的 shebang 和语法，不执行脚本业务逻辑。"""
    source = path.read_text(encoding="utf-8")
    lines = source.splitlines()
    if not lines or not lines[0].startswith("#!"):
        errors.append(f"{path.relative_to(root)}: 缺少 Python shebang")
    try:
        ast.parse(source)
    except SyntaxError as exc:
        errors.append(f"{path.relative_to(root)}: Python 语法错误: {exc}")


def main() -> int:
    parser = argparse.ArgumentParser(
        description="校验 tools/README.md 中的工具引用与脚本基础完整性"
    )
    parser.add_argument("--root", type=Path, help="仓库根目录；默认按脚本位置推断")
    args = parser.parse_args()

    root = (args.root or Path(__file__).resolve().parent.parent).resolve()
    tools_dir = root / "tools"
    readme = tools_dir / "README.md"
    errors: list[str] = []

    if not readme.exists():
        print(f"Error: 找不到 {readme.relative_to(root)}", file=sys.stderr)
        return 1

    references = referenced_files(tools_dir)
    for path in references:
        if not path.exists():
            errors.append(f"{path.relative_to(root)}: README 引用的文件不存在")
            continue
        if path.suffix == ".py":
            check_python(path, root, errors)

    if errors:
        for error in errors:
            print(f"Error: {error}", file=sys.stderr)
        return 1

    print(f"校验通过：{len(references)} 个工具引用均可解析，Python 脚本语法检查通过。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
