# SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
# SPDX-License-Identifier: AGPL-3.0-only
"""Create a deterministic sha256sum manifest or check its full inventory."""
from difflib import unified_diff
from hashlib import sha256
from pathlib import Path
import sys

header = """# SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
# SPDX-License-Identifier: AGPL-3.0-only
"""
manifest = Path("SHA256SUMS")
lines = header.splitlines(keepends=True)
for path in sorted(Path(".").rglob("*")):
    if any(p.startswith(".") or p == "__pycache__" for p in path.parts):
        continue
    if path.is_file() and path != manifest:
        lines.append(f"{sha256(path.read_bytes()).hexdigest()}  {path}\n")

if sys.argv[1:] == ["--print"]:
    sys.stdout.writelines(lines)
else:
    saved = manifest.read_text(encoding="utf-8").splitlines(keepends=True)
    if saved != lines:
        sys.stderr.writelines(unified_diff(saved, lines, "SHA256SUMS", "current"))
        sys.exit("Specification changed. Review the diff before refreshing hashes.")
    print(f"PASS | {len(lines) - 2} specification files match SHA256SUMS")
