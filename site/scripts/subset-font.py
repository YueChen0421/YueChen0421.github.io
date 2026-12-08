"""Rebuild src/fonts/yc-serif.woff2 with exactly the characters the site uses.

Run after adding text that is set in the heading face:
    uv run --with fonttools --with brotli python scripts/subset-font.py /path/to/NotoSerifSC[wght].ttf
"""
import glob
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

site = Path(__file__).resolve().parents[1]
sources = [f for f in glob.glob(str(site / "src/**/*.js"), recursive=True) if "land-dots" not in f]
text = "".join(Path(f).read_text(encoding="utf-8") for f in sources + [str(site / "index.html")])
chars = {c for c in text if ord(c) > 126} | {chr(i) for i in range(32, 127)}

font = instantiateVariableFont(TTFont(sys.argv[1]), {"wght": 700})
options = subset.Options()
options.flavor = "woff2"
options.layout_features = ["kern", "liga", "tnum", "palt", "halt"]
options.name_IDs = [1, 2]
options.hinting = False
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=[ord(c) for c in chars])
subsetter.subset(font)
font.flavor = "woff2"
font.save(site / "src/fonts/yc-serif.woff2")
print(len(chars), "characters")
