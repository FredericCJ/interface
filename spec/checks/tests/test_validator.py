# SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
# SPDX-License-Identifier: AGPL-3.0-only
"""Exercise the language processor and the independent baseline checks."""
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]


def run(*args, cwd=ROOT):
    return subprocess.run(args, cwd=cwd, text=True, stdout=subprocess.PIPE,
                          stderr=subprocess.STDOUT)


def validate(path, library="/opt/pilot/sysml.library"):
    return run("java", "-Xmx2400m", "-cp", "/opt/pilot/*",
               "checks/Validate.java", library, path)


class ValidatorTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)

    def write(self, name, source):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(source + "\n", encoding="utf-8")
        return path

    def test_kerml_and_forward_reference(self):
        types = self.write("types/Measure data.kerml",
                           "package Measure { datatype Reading; }")
        result = validate(types)
        self.assertEqual(result.returncode, 0, result.stdout)
        self.write("Example.sysml",
                   "package Readings { attribute sample : Measure::Reading; }")
        result = validate(self.root)
        self.assertEqual(result.returncode, 0, result.stdout)
        self.assertIn("Validated 2 source files", result.stdout)

    def test_syntax_and_language_selection(self):
        broken = self.write("Broken.sysml", "package Broken { part x : ; }")
        wrong = self.write("Wrong.kerml", "package Wrong { part def Sensor; }")
        result = validate(self.root)
        self.assertNotEqual(result.returncode, 0, result.stdout)
        for path in [broken, wrong]:
            self.assertRegex(result.stdout, re.escape(path.name) + r":1:\d+")

    def test_unresolved_reference(self):
        path = self.write("Missing.sysml",
                          "package Missing {\n  part x : UnknownSensor;\n}")
        kernel = self.write("Missing.kerml",
                            "package Measure { feature x : MissingType; }")
        result = validate(self.root)
        self.assertNotEqual(result.returncode, 0, result.stdout)
        self.assertRegex(result.stdout, re.escape(path.name) + r":2:\d+")
        self.assertRegex(result.stdout, re.escape(kernel.name) + r":1:\d+")
        self.assertIn("UnknownSensor", result.stdout)
        self.assertIn("MissingType", result.stdout)

    def test_no_sources(self):
        result = validate(self.root)
        self.assertNotEqual(result.returncode, 0, result.stdout)
        self.assertIn("No SysML or KerML source", result.stdout)

    def test_missing_libraries(self):
        result = validate(ROOT / "model", library=self.root)
        self.assertNotEqual(result.returncode, 0, result.stdout)
        self.assertIn("Missing library file", result.stdout)

    def test_conditions_and_procedures_are_mirrored(self):
        copy = shutil.copytree(ROOT, self.root / "spec")
        for name, original, changed, message in [
            ("Requirements", "Measure after transforms", "Skip transforms",
             "Acceptance IF-PLATE-05"),
            ("Requirements", "an explicit restart", "an automatic restart",
             "Acceptance IF-ACC-07"),
            ("Requirements", "paragraphFactor == 2.0", "paragraphFactor == 1.0",
             "Acceptance IF-QA-06"),
            ("Requirements", "all six orders of two sequentially",
             "two orders of two sequentially", "Acceptance IF-SWQ-05"),
            ("Requirements", "including static figures", "excluding stills",
             "Acceptance IF-READ-05"),
            ("Requirements", "32.8 computed em", "30 computed em",
             "Requirement text IF-READ-02"),
            ("Requirements", "any tighter instance limit", "a fixed width",
             "Acceptance IF-VIEW-02"),
            ("Verification", "At 3.5 expect", "At 4.5 expect", "Procedure IV-ADD"),
            ("Verification", "the tables alone", "the plot alone", "Procedure IV-ADD"),
            ("Verification", "the 6 ms deadline", "the 5 ms deadline", "Procedure IV-SWQ"),
            ("Verification", "visible border box", "plot",
             "Procedure IV-VIEW"),
        ]:
            with self.subTest(message):
                register = copy / (name + ".csv")
                text = register.read_text(encoding="utf-8")
                self.assertEqual(text.count(original), 1)
                register.write_text(text.replace(original, changed),
                                    encoding="utf-8")
                result = run("python3", "checks/audit.py", cwd=copy)
                register.write_text(text, encoding="utf-8")
                self.assertNotEqual(result.returncode, 0, result.stdout)
                self.assertIn(message, result.stdout)

    def test_missing_trace_and_checksum_mismatch(self):
        copy = shutil.copytree(ROOT, self.root / "spec")
        audit = ["python3", "checks/audit.py"]
        checksum = ["python3", "checks/manifest.py"]
        for command in [audit, checksum, ["sha256sum", "-c", "SHA256SUMS"]]:
            result = run(*command, cwd=copy)
            self.assertEqual(result.returncode, 0, result.stdout)

        plan = copy / "Verification.csv"
        text = plan.read_text(encoding="utf-8")
        plan.write_text(text.replace("IF-ID-01 ", "", 1), encoding="utf-8")
        result = run(*audit, cwd=copy)
        self.assertNotEqual(result.returncode, 0, result.stdout)
        self.assertIn("Verification plan coverage", result.stdout)
        result = run(*checksum, cwd=copy)
        self.assertNotEqual(result.returncode, 0, result.stdout)
        self.assertIn("Verification.csv", result.stdout)


if __name__ == "__main__":
    unittest.main()
