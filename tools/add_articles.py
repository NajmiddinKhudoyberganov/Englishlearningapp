"""Uy papkasidagi (~/) barcha .html maqolalarni ilovaga qo'shadi."""
import glob
import json
import os

# Eski fayllar oldinda: yangi maqola ro'yxat oxiriga tushadi
files = sorted(glob.glob(os.path.expanduser('~/*.html')), key=os.path.getmtime)
if not files:
    raise SystemExit("~/ ichida .html fayl topilmadi, hech narsa o'zgarmadi")

items = []
for path in files:
    with open(path, encoding='utf-8') as f:
        items.append({'title': os.path.basename(path)[:-5], 'html': f.read()})

target = os.path.join(os.path.dirname(__file__), '..', 'components', 'articles.ts')
with open(target, 'w', encoding='utf-8') as out:
    out.write('export const articles = ' + json.dumps(items, ensure_ascii=False) + ';\n')
print(len(items), "ta maqola qo'shildi")
