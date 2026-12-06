# Makes /theory-signs/*.webp from the DfT traffic sign JPGs listed in tools/theory-bank/sign-images.json.
# Source images: https://www.gov.uk/guidance/traffic-sign-images (download the JPG zips, extract all .jpg files
# into one folder). Crown copyright, reused under the Open Government Licence v3.0.
# Usage: python tools/make-sign-images.py <folder-of-extracted-jpgs>
import json, os, sys
from PIL import Image
src = sys.argv[1]
root = os.path.join(os.path.dirname(__file__), '..')
names = {v for k, v in json.load(open(os.path.join(root, 'tools/theory-bank/sign-images.json'))).items() if not k.startswith('_')}
out = os.path.join(root, 'theory-signs'); os.makedirs(out, exist_ok=True)
lookup = {f.lower(): f for f in os.listdir(src)}
for n in sorted(names):
    base, rot = (n[:-6], -90) if n.endswith('-ahead') else (n, 0)
    im = Image.open(os.path.join(src, lookup[(base + '.jpg').lower()])).convert('RGB')
    if rot: im = im.rotate(rot, expand=True, fillcolor='white')
    im.thumbnail((320, 240))
    im.save(os.path.join(out, n + '.webp'), 'WEBP', quality=82)
    print(n, im.size)
