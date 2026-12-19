#!/usr/bin/env python3
"""Rename apps to their Google Play titles (Play Console, 2026-12-19).
Cards, app pages and structured data: the full Play title. Running text: the short brand in Play casing."""
import json, re, os, glob
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FULL = ["Intuition Trainer: Psychic ESP", "Moment Now: Mindfulness Bell", "Breathing Exercises – Prana", "Decision Maker: Head & Heart",
        "Phone Detox: Block Apps, Focus", "Habit Tracker: Quit Bad Habits", "Daily Affirmations: Positive", "Why? AI Contract Checker",
        "FreeAgain: Quit Vape & Smoking", "Vovremya: Daily Reminders App", "Parent Lock: Parental Control", "FERMENT LAB: Sourdough Starter",
        "My Fridge: Leftover Recipes", "Life Compass: Personal Growth", "Frame AI: Video Editor & Maker", "Soul Code: Astrology Horoscope"]
OLD = ["INTUITION TRAINER", "MOMENT NOW", "BREATH PRANA MOMENT", "HEAD & HEART", "PHONE DETOX", "QUIT & BUILD", "AFFIRMATION", "FIGURE OUT WHY",
       "FREE AGAIN", "VOVREMYA", "PARENT LOCK", "FERMENT LAB", "MY FRIDGE", "LIFE COMPASS", "FRAME AI", "SOUL CODE"]
SHORT = ["Intuition Trainer", "Moment Now", "Breathing Exercises – Prana", "Head & Heart", "Phone Detox", "Habit Tracker", "Daily Affirmations", "Why?",
         "FreeAgain", "Vovremya", "Parent Lock", "FERMENT LAB", "My Fridge", "Life Compass", "Frame AI", "Soul Code"]
ORDER = sorted(range(len(OLD)), key=lambda i: -len(OLD[i]))  # longest first


def prose(t):
    for i in ORDER:
        t = t.replace(OLD[i], SHORT[i])
    return t


files = [f for f in glob.glob(os.path.join(B, "content", "*", "*", "*.json")) + glob.glob(os.path.join(B, "seo2", "*.json")) + glob.glob(os.path.join(B, "*.json"))]
changed = 0
for f in files:
    s = open(f, encoding="utf-8").read(); s2 = prose(s)
    if s2 != s:
        json.loads(s2); open(f, "w", encoding="utf-8").write(s2); changed += 1

# meta.json: names by index
p = os.path.join(B, "meta.json"); m = json.load(open(p, encoding="utf-8"))
for i, a in enumerate(m["apps"]):
    a["n"] = FULL[i]
json.dump(m, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# source.html
p = os.path.join(B, "source.html"); s = open(p, encoding="utf-8").read()
s = prose(s)
for i in range(len(FULL)):
    for pat in (f'n:"{SHORT[i]}"', f'"n": "{SHORT[i]}"'):
        assert s.count(pat) <= 1, pat
        s = s.replace(pat, pat.replace(SHORT[i], FULL[i]))
mm = re.search(r"^const I18N=(\{.*\});\s*$", s, re.M); d = json.loads(mm.group(1))
for l, v in d.items():
    for i, a in enumerate(v.get("apps", [])):
        a["name"] = FULL[i]
s = s[:mm.start(1)] + json.dumps(d, ensure_ascii=False) + s[mm.end(1):]
s = re.sub(r'^const FREE_APPS=\[[^\]]*\];', "const FREE_APPS=" + json.dumps([FULL[1], FULL[2]], ensure_ascii=False) + ";", s, count=1, flags=re.M)
open(p, "w", encoding="utf-8").write(s)

# build.py
p = os.path.join(B, "build.py"); b = open(p, encoding="utf-8").read()
b = re.sub(r"^FULL_NAMES = \[.*?\]\n", "FULL_NAMES = " + json.dumps(FULL, ensure_ascii=False) + "\n", b, count=1, flags=re.M | re.S)
b = b.replace('free = " Free." if a["n"] in ("MOMENT NOW", "BREATH PRANA MOMENT") else ""', 'free = " Free." if k in FREE_APPS else ""')
b = prose(b)
open(p, "w", encoding="utf-8").write(b)
print("json files changed:", changed)
