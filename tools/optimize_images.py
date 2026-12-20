import json, os, re, glob
from PIL import Image, ImageOps

RAW = re.compile(r'^/?images/.+\.(jpe?g|png)$', re.I)
changed = False

def disk(p): return p.lstrip('/')

def webp(src, out, size, q):
    im = ImageOps.exif_transpose(Image.open(src))
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
    im.thumbnail((size, size), Image.LANCZOS)
    im.save(out, quality=q, method=6)
    return im.size

def used_elsewhere(path):
    for f in glob.glob('*.html') + glob.glob('css/*.css') + glob.glob('js/*.js'):
        if path.lstrip('/') in open(f, encoding='utf-8').read(): return True
    return False

def convert(val, size=1600, q=80):
    global changed
    p = disk(val)
    if not RAW.match(val) or not os.path.exists(p): return val
    out = os.path.splitext(p)[0] + '.webp'
    webp(p, out, size, q)
    if not used_elsewhere(p): os.remove(p)
    changed = True
    print('convertita', p, '->', out)
    return '/' + out

# foto di Vanessa: originale -> -full.webp (2000) + miniatura .webp (900)
f = 'data/foto.json'
d = json.load(open(f, encoding='utf-8'))
for it in d.get('foto', []):
    src = it.get('src', '')
    p = disk(src)
    if RAW.match(src) and os.path.exists(p):
        base = os.path.splitext(p)[0]
        webp(p, base + '-full.webp', 2000, 82)
        w, h = webp(p, base + '.webp', 900, 76)
        if not used_elsewhere(p): os.remove(p)
        it.update(src='/' + base + '-full.webp', thumb='/' + base + '.webp', w=w, h=h)
        changed = True
        print('foto', p)
    elif src and not it.get('thumb'):
        it['thumb'] = src
        changed = True
json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

f = 'data/social.json'
d = json.load(open(f, encoding='utf-8'))
for k in ('progetti', 'galleria'):
    for it in d.get(k, []): it['img'] = convert(it.get('img', ''), 1400)
json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

f = 'data/siti.json'
d = json.load(open(f, encoding='utf-8'))
for it in d.get('siti', []):
    for k in ('shot_mobile', 'shot_desktop', 'logo'): it[k] = convert(it.get(k, ''), 1900, 82)
json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

print('modifiche' if changed else 'niente da ottimizzare')
