#!/usr/bin/env python3
"""Synthetic fixture checks only, not FAA chart verification."""
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
import fitz

spec = importlib.util.spec_from_file_location("acquire", Path(__file__).with_name("acquire-faa-chart-assets.py"))
acquire = importlib.util.module_from_spec(spec)
spec.loader.exec_module(acquire)

class ExtractionTests(unittest.TestCase):
    def fixture(self, path, shift=0):
        with fitz.open() as doc:
            for i in range(12):
                page = doc.new_page(width=612, height=792)
                if i == 0:
                    page.insert_text((70, 80), "April 2026 Edition")
                if i in (8, 9):
                    name, num, bounds, chart, airport = acquire.FIGURES[i-8]
                    page.insert_text((70, 70), f"{airport} {chart} 2025")
                    p = fitz.Pixmap(fitz.csRGB, fitz.IRect(0,0,640,480), False)
                    p.clear_with(160 if i == 8 else 210)
                    x0,y0,x1,y1 = bounds
                    rect = fitz.Rect(x0*612+shift,y0*792,x1*612+shift,y1*792)
                    page.insert_image(rect, pixmap=p, keep_proportion=False)
            doc.save(path)

    def test_extract_and_manifest(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            self.fixture(root/"fixture.pdf")
            out = root/"out"
            out.mkdir()
            acquire.extract(root/"fixture.pdf",out)
            m = json.loads((out/"manifest.json").read_text())
            self.assertEqual(m["review_status"], "pending-extracted-image-visual-review")
            self.assertEqual([f["page"] for f in m["figures"]],[9,10])
            for fig in m["figures"]:
                self.assertEqual(acquire.digest((out/fig["file"]).read_bytes()),fig["sha256"])
                self.assertTrue((out/fig["source_page_render"]).is_file())
                self.assertEqual(fig["width"],640)
                self.assertEqual(fig["height"],480)

    def test_wrong_placement_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            self.fixture(root/"fixture.pdf",shift=110)
            out = root/"out"
            out.mkdir()
            with self.assertRaisesRegex(ValueError, "matching embedded chart"):
                acquire.extract(root/"fixture.pdf",out)
            self.assertFalse((out/"manifest.json").exists())

if __name__ == "__main__":
    unittest.main()
