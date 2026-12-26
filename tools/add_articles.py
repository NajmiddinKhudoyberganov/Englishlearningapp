"""~/ dagi .html maqolalarni qo'shadi, avvalgilarini o'chirmaydi."""
import glob, json, os, sys

target = os.path.join(os.path.dirname(__file__), '..', 'components', 'articles.ts')

def load(path):
    with open(path, encoding='utf-8') as f:
        text = f.read()
    return json.loads(text[text.index('= ') + 2:].strip().rstrip(';'))

items = {}
# 1) argument sifatida berilgan eski nusxa, 2) hozirgi ro'yxat
for path in sys.argv[1:] + [target]:
    for article in load(path):
        items[article['title']] = article['html']
# 3) ~/ dagi yangi yoki o'zgargan fayllar
for path in sorted(glob.glob(os.path.expanduser('~/*.html')), key=os.path.getmtime):
    with open(path, encoding='utf-8') as f:
        items[os.path.basename(path)[:-5]] = f.read()

data = [{'title': t, 'html': h} for t, h in items.items()]
with open(target, 'w', encoding='utf-8') as out:
    out.write('export const articles = ' + json.dumps(data, ensure_ascii=False) + ';\n')
print(len(data), 'ta maqola bor')
