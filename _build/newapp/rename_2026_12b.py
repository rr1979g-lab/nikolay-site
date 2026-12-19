#!/usr/bin/env python3
"""Second pass: Title-case brand spellings left in running text (see rename_2026_12.py)."""
import json, re, os, glob
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def fix(t, lang):
    t = re.sub(r"(?i)\b(habit tracker|трекер привычек|трекер звичок)\s+Quit & Build", "Habit Tracker", t)
    t = t.replace("Quit & Build", "Habit Tracker")
    t = t.replace("Breath Prana Moment", "Breathing Exercises – Prana")
    t = t.replace("«Разберись почему»", "Why?").replace("Разберись почему", "Why?")
    if lang == "de":
        t = re.sub(r"\bAffirmation-App\b", "Daily-Affirmations-App", t)
        t = re.sub(r"\bApp Affirmation\b", "App Daily Affirmations", t)
        t = re.sub(r"\bAffirmation bietet\b", "Daily Affirmations bietet", t)
    else:
        t = re.sub(r"(?<!Daily )\bAffirmation\b(?![a-zA-Z])", "Daily Affirmations", t)
    return t
n = 0
for f in glob.glob(os.path.join(B, "content", "*", "*", "*.json")):
    lang = f.split(os.sep)[-3]
    s = open(f, encoding="utf-8").read(); s2 = fix(s, lang)
    if s2 != s:
        json.loads(s2); open(f, "w", encoding="utf-8").write(s2); n += 1
for f in [os.path.join(B, "source.html"), os.path.join(B, "meta.json")] + glob.glob(os.path.join(B, "seo2", "*.json")):
    s = open(f, encoding="utf-8").read(); s2 = fix(s, "xx")
    if s2 != s:
        open(f, "w", encoding="utf-8").write(s2); n += 1
print("files changed:", n)
