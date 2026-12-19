#!/usr/bin/env python3
"""Add SOUL CODE (astrology & tarot), mark every app as released, refresh FIGURE OUT WHY / VOVREMYA card texts."""
import json, re, base64, os, hashlib, io
from PIL import Image
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(B)
LANGS = ["en", "ru", "uk", "ar", "zh", "fr", "de", "he", "hi", "id", "it", "ja", "ko", "pt", "es", "tr", "bn", "mr", "te", "ta"]
T = {}
for f in ("texts_a.py", "texts_b.py", "texts_c.py"):
    exec(open(os.path.join(B, "newapp", "soul", f), encoding="utf-8").read())
exec(open(os.path.join(B, "newapp", "soul", "fix_cards.py"), encoding="utf-8").read())
URL = "https://play.google.com/store/apps/details?id=com.nikolay.soulcode"

# icon 256x256 webp, named by content hash like the others
im = Image.open(os.path.join(B, "newapp", "soul", "icon-512.png")).convert("RGB").resize((256, 256), Image.LANCZOS)
buf = io.BytesIO(); im.save(buf, "WEBP", quality=88); data = buf.getvalue()
img = f"/img/{hashlib.sha256(data).hexdigest()[:10]}.webp"
open(os.path.join(ROOT, img.lstrip("/")), "wb").write(data)

# 1) content pages
for l in LANGS:
    t = T[l]
    doc = {"slug": "soul-code", "title": t["title"], "description": t["description"], "h1": t["h1"], "lead": t["lead"],
           "sections": [{"h2": t["s1h"], "ul": t["s1"]}, {"h2": t["s2h"], "p": [t["s2"]]}, {"h2": t["s3h"], "p": [t["s3"]]},
                        {"h2": t["s4h"], "p": [t["s4"]]}, {"h2": t["s5h"], "ol": t["s5"]}],
           "faq": [{"q": q, "a": a} for q, a in t["faq"]], "related": ["intuition-trainer", "life-compass", "head-heart"]}
    json.dump(doc, open(os.path.join(B, "content", l, "apps", "soul-code.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# 2) meta.json
m = json.load(open(os.path.join(B, "meta.json"), encoding="utf-8"))
names = [a["n"] for a in m["apps"]]
if "SOUL CODE" not in names:
    m["apps"].append({"n": "SOUL CODE", "url": URL, "img": img})
    for l in LANGS:
        m["app_txt"][l].append({"head": T[l]["head"], "desc": T[l]["cdesc"]})
fi, pi = names.index("FIGURE OUT WHY"), names.index("VOVREMYA")
for l in LANGS:
    m["app_txt"][l][fi] = {"head": FOW[l][1], "desc": FOW[l][2]}
    m["app_txt"][l][pi]["desc"] = PILL[l]
json.dump(m, open(os.path.join(B, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# 3) source.html
P = os.path.join(B, "source.html"); s = open(P, encoding="utf-8").read()
if '"n": "SOUL CODE"' not in s:
    icon = "data:image/webp;base64," + base64.b64encode(data).decode()
    app = {"k": "SC", "c": "#2A1F5C", "n": "SOUL CODE", "img": icon, "url": URL,
           "ru": [T["ru"]["sub"], T["ru"]["cdesc"]], "en": [T["en"]["sub"], T["en"]["cdesc"]]}
    anchor = "COURSES[2].url="
    assert s.count(anchor) == 1
    s = s.replace(anchor, "APPS.push(" + json.dumps(app, ensure_ascii=False) + ");\n" + anchor)

def table(name, fn):
    global s
    mm = re.search(r"^const " + name + r"=(\{.*\});\s*$", s, re.M)
    d = json.loads(mm.group(1)); fn(d)
    s = s[:mm.start(1)] + json.dumps(d, ensure_ascii=False) + s[mm.end(1):]

def i18n(d):
    for l, v in d.items():
        if l in T and "apps" in v:
            if len(v["apps"]) == 15:
                v["apps"].append({"name": "SOUL CODE", "sub": T[l]["sub"], "desc": T[l]["cdesc"]})
            for a in v["apps"]:
                if a["name"] == "FIGURE OUT WHY": a["sub"], a["desc"] = FOW[l][0], FOW[l][2]
                if a["name"] == "VOVREMYA": a["desc"] = PILL[l]

def apptxt(d):
    for l, v in d.items():
        if l in T and isinstance(v, list):
            if len(v) == 15:
                v.append({"head": T[l]["head"], "desc": T[l]["cdesc"]})
            v[fi] = {"head": FOW[l][1], "desc": FOW[l][2]}
            v[pi]["desc"] = PILL[l]

table("I18N", i18n); table("APP_TXT", apptxt)

# ru/en cards of the two apps live in the APPS objects: "ru": [sub, desc], "en": [sub, desc]
def fix_obj(name, ru, en):
    global s
    i = s.index(f'n:"{name}"')
    j = s.index("]}", s.index("en:[", i)) + 1
    seg = s[i:j]
    seg2 = re.sub(r'ru:\[[^\]]*\]', lambda _: "ru:" + json.dumps(ru, ensure_ascii=False), seg, count=1)
    seg2 = re.sub(r'en:\[[^\]]*\]', lambda _: "en:" + json.dumps(en, ensure_ascii=False), seg2, count=1)
    assert seg2 != seg, name
    s = s[:i] + seg2 + s[j:]

fix_obj("FIGURE OUT WHY", [FOW["ru"][0], FOW["ru"][2]], [FOW["en"][0], FOW["en"][2]])
fix_obj("VOVREMYA", ["Напоминания о лекарствах", PILL["ru"]], ["Medicine reminders", PILL["en"]])
open(P, "w", encoding="utf-8").write(s)
print("icon", img)
