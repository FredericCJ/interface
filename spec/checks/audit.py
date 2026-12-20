# SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
# SPDX-License-Identifier: AGPL-3.0-only
"""Check the Interface baseline and trace tables separately from the parser."""
from collections import Counter
from pathlib import Path
import csv
import re
from guide import Catalogue

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def rows(path):
    with (ROOT / path).open(encoding="utf-8", newline="") as source:
        for tag in ("SPDX-FileCopyrightText", "SPDX-License-Identifier"):
            check(source.readline().startswith(f"# {tag}: "), f"{path}: {tag}")
        return list(csv.DictReader(source))


def check(condition, label):
    if not condition:
        raise ValueError(label)


def documentation(text):
    return " ".join(re.sub(r"\n *\* ?", " ", text).split())


def acceptance(block):
    """Mirror the register's conjunction of expressions and prose conditions."""
    expressions, notes = [], []
    for part in block.split("require constraint {")[1:]:
        value = part.split("}", 1)[0].strip()
        if value.startswith("doc /*") and value.endswith("*/"):
            notes.append(documentation(value[6:-2]))
        else:
            expressions.append(" ".join(value.split()))
    return " | ".join(filter(None, [" AND ".join(expressions), *notes]))


model = {p.relative_to(ROOT).as_posix(): read(p)
         for p in sorted((ROOT / "model").glob("*.sysml"))}
text = "\n".join(model.values())
reqs = rows("Requirements.csv")
plan = rows("Verification.csv")
sources = read("Sources.md")
check(len(model) == 20, "Unexpected model file count")
check(len(reqs) == 181 and len(plan) == 25, "Review baseline counts")
ids = [r["ID"] for r in reqs]
check(len(set(ids)) == len(ids), "Duplicate requirement ID")
check(Counter(re.findall(r"requirement <'(IF-[A-Z]+-\d+)'>", text)) == Counter(ids),
      "Mismatch between model and register")
check(Counter(re.findall(r"verify ([\w:.]+);", text)) ==
      Counter(r["Qualified usage"] for r in reqs), "Verification coverage")
check(Counter(i for v in plan for i in v["Requirements"].split()) == Counter(ids),
      "Verification plan coverage")
check(Counter(r["Level"] for r in reqs) == {"Mandatory": 175, "Advisory": 6}, "Levels")
seen = set()
for r in reqs:
    leaf = r["Qualified usage"].split(".")[-1]
    marker = "requirement <'" + r["ID"] + "'> " + leaf + " : BlogRequirement {"
    file = model[r["Model file"]]
    check(file.count(marker) == 1, r["ID"])
    block = file.split(marker)[1].split("\n        }")[0]
    check("require constraint" in block, "Missing constraint " + r["ID"])
    check('sourceRefs = "' + r["Source keys"] + '";' in block, "Wrong source " + r["ID"])
    doc = re.search(r"doc /\*(.*?)\*/", block, re.S).group(1)
    check(r["Requirement"] == documentation(doc), "Requirement text " + r["ID"])
    check(r["Required condition"] == acceptance(block), "Acceptance " + r["ID"])
    mode = "mandatory" if r["Level"] == "Mandatory" else "recommendations"
    check(r["Qualified usage"].startswith("InterfaceBaseline::" + mode + "."), r["ID"])
    for key in r["Source keys"].split():
        seen.add(key)
        line = next(s for s in sources.splitlines() if s.startswith("| `" + key + "` |"))
        check("`" + r["ID"] + "`" in line, "Missing reverse source trace " + r["ID"])
    v = next(v for v in plan if v["ID"] == r["Verification"])
    check(r["ID"] in v["Requirements"].split() and r["Method"] == v["Method"], r["ID"])
    case = "Check" + r["Qualified usage"].split(".")[1][0].upper() + r["Qualified usage"].split(".")[1][1:]
    body = text.split("verification def " + case + " {")[1].split("\n    }")[0]
    procedure = re.search(r"doc /\*(.*?)\*/", body, re.S).group(1)
    check(v["Procedure"] == documentation(procedure), "Procedure " + v["ID"])
    check("verify " + r["Qualified usage"] + ";" in body, "Wrong case " + r["ID"])
    check("VerificationMethodKind::" + v["Method"] in body, "Wrong method " + r["ID"])
    check("verification <'" + v["ID"] + "'>" in text, "Missing case usage " + v["ID"])

# The model carries the visual rules in the sourceRefs checked above.
expected_rules = {c + str(i) for c, n in zip("PCSTGAV", (4, 3, 4, 3, 5, 3, 4))
                  for i in range(1, n + 1)}
rules = {key for key in seen if re.fullmatch(r"[PCSTGAV]\d+", key)}
check(rules == expected_rules, "Visual directive coverage")
check({"D-SCOPE", "D-OBJ", "D-MODE"} <= seen, "Visual design scope")
references = re.findall(r"metadata <(R\d+)> \w+ : DesignReference", text)
check(Counter(references) == Counter(f"R{i:02d}" for i in range(1, 31)),
      "Design reference coverage")
check({f"U{i:02d}" for i in range(1, 15)} <= seen, "Author request coverage")

check({"DAAS-" + key for key in "MCFLSV"} <= seen, "Course coverage")

# Independent transcription of the supplied configurations, including CSS rounding.
expected = {
    "14-full": (2160, 1440, 100, 2160, 1260),
    "27-full": (2560, 1440, 100, 2560, 1260),
    "24-full": (1920, 1080, 100, 1920, 900),
    "27-half": (1280, 1440, 100, 1280, 1260),
    "14-half": (1080, 1440, 100, 1080, 1260),
    "24-half": (960, 1080, 100, 960, 900),
    "14-full-150": (2160, 1440, 150, 1440, 780),
    "27-full-150": (2560, 1440, 150, 1707, 780),
    "27-half-150": (1280, 1440, 150, 853, 780),
    "14-half-150": (1080, 1440, 150, 720, 780),
}
matrix = rows("Displays.csv")
check(len(matrix) == len(expected) == text.count(" : DisplayProfile {"), "Profile count")
names = {}
for name, block in re.findall(r"attribute (\w+) : DisplayProfile \{(.*?)\n    \}", text, re.S):
    key = re.search(r'displayId = "(.+?)";', block).group(1)
    values = tuple(int(re.search(attr + r" = (\d+);", block).group(1)) for attr in
                   ["screenWidthPx", "screenHeightPx", "scalePercent",
                    "viewportWidthCssPx", "viewportHeightCssPx"])
    check(values == expected[key], "Profile " + key)
    names[key] = name
flat = " ".join(text.split())
check(names.keys() == expected.keys() == {r['Profile ID'] for r in matrix}, "Missing profile")
for row in matrix:
    key = row["Profile ID"]
    name = names[key]
    check(tuple(map(int, list(row.values())[1:6])) == expected[key], key)
    check(f"site.{name}Render.layoutWidthCssPx == DisplayConditions::{name}.viewportWidthCssPx" in flat, key)
    ref = key.removesuffix("-150") if key.endswith("-150") else ""
    check(row["Reference at 100%"] == ref, key)
    if ref:
        base = names[ref]
        check(f"site.{name}Render.fontSizeCssPx * DisplayConditions::{name}.scalePercent == "
              f"site.{base}Render.fontSizeCssPx * DisplayConditions::{base}.scalePercent" in flat, key)
for exp in ["informativeTextContrast >= 7.0", "essentialNonTextContrast >= 3.0",
            "reflowTestWidthCssPx == 320", "textResizeTestPercent == 200",
            "lineHeightFactor == 1.5", "paragraphFactor == 2.0", "letterEm == 0.12", "wordEm == 0.16"]:
    check(exp in text, exp)
print("PASS | 181 leaf IDs | 25 verification cases | 26 directive rules | 10 profiles | 4 scale pairs")

# Every annotation is read from the model, including its primary target.
book = Catalogue()
check(set(book.readings) == {f'D{i:02}' for i in range(1, 85)},
      'Incomplete reading inventory')
practices = {*range(1, 36), *range(41, 74), *range(81, 110)}
check(set(book.practices) == {f'P{i:03}' for i in practices},
      'Incomplete practice inventory')
# Keep the baseline minimums. The HTML tests compare the exact article,
# heading and figure inventories, including any additions, after each build.
check(len(book.articles) == 7 and len(book.panels) >= 50
      and len(book.sections) >= 63
      and {slug for slug, _ in book.sections} == book.articles.keys(),
      'Review article, section and figure coverage')
check({r for r in ids if r.split('-')[1] in {'CAP','RFC','ADD','NUM','ABI','MAIL','SWQ'}}
      == set(book.owners), 'Incomplete article-specific coverage')
print(f"PASS | 84 readings | {len(book.practices)} editorial practices | "
      f"7 articles | {len(book.sections)} sections | {len(book.panels)} briefs")
