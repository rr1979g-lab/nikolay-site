#!/usr/bin/env python3
"""Add the book «Анатомия прибыльного магазина» (Litres, 2026-12-29) to every place a book lives."""
import json, re, os, io, base64, hashlib
from PIL import Image
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ROOT = os.path.dirname(B)
LANGS = ["en", "ru", "uk", "ar", "zh", "fr", "de", "he", "hi", "id", "it", "ja", "ko", "pt", "es", "tr", "bn", "mr", "te", "ta"]
exec(open(os.path.join(B, "newapp", "store", "texts.py"), encoding="utf-8").read())
SLUG, SLUG_RU, URL, STORE, COLOR = "anatomy-of-a-profitable-store", "anatomiya-pribylnogo-magazina", "https://www.litres.ru/75326309/", "Литрес", "#2E4A3A"
def t_of(l): return T["ru"]["t"] if l == "ru" else TT

im = Image.open(os.path.join(B, "newapp", "store", "cover.png")).convert("RGB")
im = im.resize((257, round(257 * im.height / im.width)), Image.LANCZOS)
buf = io.BytesIO(); im.save(buf, "WEBP", quality=90); data = buf.getvalue()
img = f"/img/{hashlib.sha256(data).hexdigest()[:10]}.webp"; open(os.path.join(ROOT, img.lstrip("/")), "wb").write(data)

for l in LANGS:
    t = T[l]
    doc = {"slug": SLUG, "title": t["title"], "description": t["description"], "h1": t["h1"], "lead": t["lead"],
           "sections": [{"h2": t["s1h"], "p": t["s1"]}, {"h2": t["s2h"], "ul": t["s2"]}, {"h2": t["s3h"], "p": [t["s3"]]}, {"h2": t["s4h"], "p": [t["s4"]]}],
           "faq": [{"q": q, "a": a} for q, a in t["faq"]], "related": ["the-right-choice", "head-heart"]}
    json.dump(doc, open(os.path.join(B, "content", l, "books", SLUG + ".json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

m = json.load(open(os.path.join(B, "meta.json"), encoding="utf-8"))
if all(b["url"] != URL for b in m["books"]):
    m["books"].append({"t": {l: t_of(l) for l in LANGS}, "img": img, "url": URL, "store": STORE, "urlRu": "", "storeRu": ""})
    for l in LANGS:
        m["book_txt"][l].append({"head": T[l]["head"], "desc": T[l]["cdesc"]})
json.dump(m, open(os.path.join(B, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

P = os.path.join(B, "source.html"); s = open(P, encoding="utf-8").read()
if URL not in s:
    entry = {"c": COLOR, "img": "data:image/webp;base64," + base64.b64encode(data).decode(), "url": URL, "store": STORE,
             "ru": {"t": T["ru"]["t"], "s": T["ru"]["s"], "d": [T["ru"]["d"]]}, "en": {"t": TT, "s": T["en"]["s"], "d": [T["en"]["d"]]}}
    i = s.index('BOOKS.push({"c": "#9A6A12"'); j = s.index("});", i) + 3
    s = s[:j] + " BOOKS.push(" + json.dumps(entry, ensure_ascii=False) + ");" + s[j:]
    k = s.index('"Откройся своим мечтам":['); k2 = s.index("]", k) + 1
    s = s[:k2] + ',\n "' + T["ru"]["t"] + '":' + json.dumps([T["ru"]["ben"], T["en"]["ben"]], ensure_ascii=False) + s[k2:]
    def table(name, fn):
        global s
        mm = re.search(r"^const " + name + r"=(\{.*\});\s*$", s, re.M); d = json.loads(mm.group(1)); fn(d)
        s = s[:mm.start(1)] + json.dumps(d, ensure_ascii=False) + s[mm.end(1):]
    def i18n(d):
        for l, v in d.items():
            if l in T and "books" in v and len(v["books"]) == 7:
                v["books"].append({"t": t_of(l), "s": T[l]["s"], "d": [T[l]["d"]], "ben": T[l]["ben"]})
    def booktxt(d):
        for l, v in d.items():
            if l in T and isinstance(v, list) and len(v) == 7:
                v.append({"head": T[l]["head"], "desc": T[l]["cdesc"]})
    table("I18N", i18n); table("BOOK_TXT", booktxt)
    open(P, "w", encoding="utf-8").write(s)

s = open(P, encoding="utf-8").read()
s = s.replace('"minus-25-kg","open-up-to-your-dreams"];', f'"minus-25-kg","open-up-to-your-dreams","{SLUG}"];', 1); open(P, "w", encoding="utf-8").write(s)
p = os.path.join(B, "build.py"); b = open(p, encoding="utf-8").read()
b = b.replace('"minus-25-kg", "open-up-to-your-dreams"]', f'"minus-25-kg", "open-up-to-your-dreams", "{SLUG}"]', 1)
b = b.replace('"minus-25-kg", "otkrojsya-svoim-mechtam"]', f'"minus-25-kg", "otkrojsya-svoim-mechtam", "{SLUG_RU}"]', 1)
open(p, "w", encoding="utf-8").write(b)
p = os.path.join(B, "og.js"); o = open(p, encoding="utf-8").read()
o = o.replace('"minus-25-kg","open-up-to-your-dreams"]', f'"minus-25-kg","open-up-to-your-dreams","{SLUG}"]', 1)
open(p, "w", encoding="utf-8").write(o)
print("img", img)
