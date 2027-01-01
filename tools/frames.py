"""Turns the rendered frames into the two sizes the page plays."""
import glob, os, sys
from PIL import Image
S = "/mnt/user-data/uploads/f/concept-sites/render/out/ankur/"
names = {f"months-{round(i*25):04d}": f"months-{i:02d}" for i in range(49)} | {f"graft-{round(i*1.66667):04d}": f"graft-{i:02d}" for i in range(61)}
n = 0
for a, b in names.items():
    if not os.path.exists(S + a + ".webp"): continue
    m = Image.open(S + a + ".webp").convert("RGB"); q = 74 if "months" in a else 80
    m.save(f"public/art/l/{b}.webp", quality=q, method=5); w = m.crop((270, 0, 1170, 900)) if "graft" in a else m.crop((180, 0, 1260, 900))
    w.resize((round(w.width * 760 / 900), 760), 3).save(f"public/art/s/{b}.webp", quality=70, method=5); n += 1
print(n, "of", len(names)); os.system("du -sh public/art/l public/art/s")
