#!/usr/bin/env python3
"""Acquire original FAA sample images; never silently publish them."""
import argparse
import hashlib
import json
from pathlib import Path
import urllib.request
import fitz

URL = "https://www.faa.gov/training_testing/testing/April_2026_Edition.pdf"
# Bounding boxes normalized from visual inspection of FAA PDF pages 9 and 10.
# The image placement must match before extraction. No synthetic fallback.
FIGURES = [
    ("millville-miv", 9, (0.082, 0.192, 0.414, 0.388), "Washington", "MILLVILLE"),
    ("grand-canyon-gcn", 10, (0.082, 0.146, 0.414, 0.379), "Las Vegas", "GRAND CANYON"),
]

def digest(data):
    return hashlib.sha256(data).hexdigest()

def acquire(path):
    req = urllib.request.Request(URL, headers={"User-Agent": "FlightSchool-ChartTraining/1.0"})
    with urllib.request.urlopen(req, timeout=60) as response:
        data = response.read(30_000_001)
    if len(data) > 30_000_000 or not data.startswith(b"%PDF-"):
        raise ValueError("Expected bounded PDF response; no assets produced")
    path.write_bytes(data)

def extract(pdf, out):
    raw = pdf.read_bytes()
    if not raw.startswith(b"%PDF-"):
        raise ValueError("Input is not PDF")
    manifest = {"source": URL, "source_sha256": digest(raw), "edition": "April 2026 advisory",
                "chart_effective": "2025-06-12", "chart_expires": "2025-08-07",
                "review_status": "pending-extracted-image-visual-review", "figures": []}
    with fitz.open(pdf) as doc:
        if len(doc) != 12 or "April 2026 Edition" not in doc[0].get_text():
            raise ValueError("Unexpected advisory edition or page count")
        for name, page_number, bounds, chart, airport in FIGURES:
            page = doc[page_number - 1]
            text = page.get_text().upper()
            if airport not in text or chart.upper() not in text or "2025" not in text:
                raise ValueError(f"Unexpected page text at {page_number}")
            expected = fitz.Rect(bounds[0]*page.rect.width, bounds[1]*page.rect.height,
                                 bounds[2]*page.rect.width, bounds[3]*page.rect.height)
            matches = []
            for info in page.get_image_info(xrefs=True):
                rect = fitz.Rect(info["bbox"])
                union = rect | expected
                overlap = (rect & expected).get_area()/union.get_area() if union.get_area() else 0
                if overlap >= 0.80 and info["xref"] > 0:
                    matches.append((info, overlap))
            if len(matches) != 1:
                raise ValueError(f"Page {page_number}: expected exactly one matching embedded chart, got {len(matches)}")
            info, overlap = matches[0]
            native = doc.extract_image(info["xref"])
            ext = native["ext"].lower()
            if ext not in ("png", "jpeg", "jpg") or min(native["width"], native["height"]) < 200:
                raise ValueError("Unexpected image type or insufficient source resolution")
            filename = name+"."+ext
            data = native["image"]
            (out / filename).write_bytes(data)
            # Render original page for visual comparison; do not confuse with extracted asset.
            page.get_pixmap(matrix=fitz.Matrix(1.5,1.5), alpha=False).save(out / (name+"-source-page.png"))
            manifest["figures"].append({"id": name, "file": filename, "page": page_number,
                "chart": chart, "width": native["width"], "height": native["height"],
                "sha256": digest(data), "placement_overlap": round(overlap, 4),
                "source_page_render": name+"-source-page.png",
                "source_url": URL+"#page="+str(page_number), "navigation": "prohibited-training-only"})
    (out / "manifest.json").write_text(json.dumps(manifest, indent=2)+"\n", encoding="utf-8")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--pdf", type=Path, help="Use original downloaded FAA advisory PDF instead of fetching")
    parser.add_argument("--out", type=Path, default=Path("chart-acquisition"))
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=False)
    pdf = args.pdf or args.out / "faa-april-2026.pdf"
    if args.pdf is None:
        acquire(pdf)
    extract(pdf, args.out)
    print("Candidate assets extracted. Inspect source-page renders and native figures before integrating.")

if __name__ == "__main__":
    main()
