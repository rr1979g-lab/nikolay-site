#!/usr/bin/env python3
"""Renders the daily 9:16 NewsDot.Global short news video for one language.

Input: the kit from https://newsdotglobal.com/api/public/video-kit?lang=<ru|en|he>
(script parts with on-screen captions, cover images and one MP3 per part, all made by the site).
Output: <out>/<lang>.mp4 (1080x1920, 30 fps, H.264 + AAC) and <out>/<lang>.json (title, parts).
Needs: ffmpeg, Pillow with raqm (Hebrew), Noto fonts (fonts-noto-core).
"""
import argparse, io, json, os, subprocess, sys, tempfile, urllib.request
from datetime import date as Date
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

W, H, FPS = 1080, 1920, 30
RED = (220, 38, 38)
SITE = "https://newsdotglobal.com"
FONT_DIR = "/usr/share/fonts/truetype/noto"

HEAD = {"ru": "Главные новости дня", "en": "Today's top news", "he": "החדשות המרכזיות של היום"}
MONTHS = {
    "ru": ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
    "en": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    "he": ["בינואר", "בפברואר", "במרץ", "באפריל", "במאי", "ביוני", "ביולי", "באוגוסט", "בספטמבר", "באוקטובר", "בנובמבר", "בדצמבר"],
}
OUTRO = {"ru": "Читайте полностью", "en": "Read the full stories", "he": "קראו את הכתבות המלאות"}


def nice_date(lang, iso):
    d = Date.fromisoformat(iso)
    m = MONTHS[lang][d.month - 1]
    return f"{m} {d.day}, {d.year}" if lang == "en" else f"{d.day} {m} {d.year}"


def font(lang, size, bold=True):
    if lang == "he":  # Noto Sans Hebrew has no digits or Latin punctuation; DejaVu Sans covers Hebrew, digits and Latin
        path = "/usr/share/fonts/truetype/dejavu/" + ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf")
    else:
        path = os.path.join(FONT_DIR, "NotoSans-Bold.ttf" if bold else "NotoSans-Regular.ttf")
    return ImageFont.truetype(path, size, layout_engine=ImageFont.Layout.RAQM)


def fetch(url, timeout=60):
    req = urllib.request.Request(url, headers={"User-Agent": "newsdot-video/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def wrap(draw, text, fnt, width, lang):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = f"{cur} {w}".strip()
        if draw.textlength(t, font=fnt, direction="rtl" if lang == "he" else None) <= width:
            cur = t
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def text_block(draw, lines, fnt, y, lang, fill=(255, 255, 255), gap=1.18):
    size = fnt.size
    for ln in lines:
        kw = {"direction": "rtl"} if lang == "he" else {}
        w = draw.textlength(ln, font=fnt, **kw)
        draw.text(((W - w) / 2, y), ln, font=fnt, fill=fill, **kw)
        y += int(size * gap)
    return y


def background(cover):
    """Cover filling the frame (blurred, darkened) with the sharp cover on top."""
    if cover is None:
        bg = Image.new("RGB", (W, H), (24, 24, 28))
        return bg, None
    bg = ImageOps.fit(cover, (W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(28))
    bg = Image.blend(bg, Image.new("RGB", (W, H), (0, 0, 0)), 0.45)
    fg = ImageOps.fit(cover, (W, int(W * 0.75)), Image.LANCZOS)
    return bg, fg


def frame(part, lang, iso, idx, total, cover):
    bg, fg = background(cover)
    img = bg.copy()
    d = ImageDraw.Draw(img)
    # top brand bar
    d.rectangle([0, 0, W, 150], fill=RED)
    brand = font("en", 64)
    d.text((60, 38), "NewsDot.Global", font=brand, fill="white")
    small = font(lang, 40, bold=False)
    dt = nice_date(lang, iso)
    kw = {"direction": "rtl"} if lang == "he" else {}
    d.text((W - 60 - d.textlength(dt, font=small, **kw), 56), dt, font=small, fill="white", **kw)

    if part["kind"] == "outro":
        logo = font("en", 110)
        y = 640
        y = text_block(d, [OUTRO[lang]], font(lang, 72), y, lang)
        y += 40
        d.rounded_rectangle([110, y, W - 110, y + 200], radius=40, fill=RED)
        w = d.textlength("newsdotglobal.com", font=font("en", 76))
        d.text(((W - w) / 2, y + 52), "newsdotglobal.com", font=font("en", 76), fill="white")
        y += 300
        text_block(d, ["16 languages · 16 countries" if lang == "en" else ("16 языков · 16 стран" if lang == "ru" else "16 שפות · 16 מדינות")], font(lang, 52, bold=False), y, lang, fill=(235, 235, 235))
        return img

    if fg is not None:
        img.paste(fg, (0, 230))
    if part["kind"] == "intro":
        y = 230 + int(W * 0.75) + 90
        y = text_block(d, wrap(d, HEAD[lang], font(lang, 96), W - 140, lang), font(lang, 96), y, lang)
        text_block(d, [dt], font(lang, 60, bold=False), y + 30, lang, fill=(240, 240, 240))
        return img

    # story: caption + spoken text
    y = 230 + int(W * 0.75) + 60
    d.rounded_rectangle([60, y - 10, 60 + 170, y + 60], radius=18, fill=RED)
    d.text((88, y), f"{idx}/{total}", font=font("en", 48), fill="white")
    y += 110
    cap_f = font(lang, 78)
    y = text_block(d, wrap(d, part["caption"], cap_f, W - 120, lang)[:3], cap_f, y, lang)
    y += 30
    body_f = font(lang, 48, bold=False)
    text_block(d, wrap(d, part["text"], body_f, W - 140, lang)[:6], body_f, y, lang, fill=(230, 230, 230), gap=1.3)
    return img


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        sys.stderr.write(r.stderr[-2000:])
        raise SystemExit(f"ffmpeg failed: {' '.join(cmd[:3])}")


def render(lang, kit, out_dir):
    iso = kit["date"]
    stories = [p for p in kit["parts"] if p["kind"] == "story"]
    with tempfile.TemporaryDirectory() as tmp:
        segs = []
        n = 0
        for i, part in enumerate(kit["parts"]):
            cover = None
            if part.get("cover"):
                try:
                    cover = Image.open(io.BytesIO(fetch(part["cover"]))).convert("RGB")
                except Exception as e:  # missing cover → plain background
                    print(f"cover {i} failed: {e}", file=sys.stderr)
            if part["kind"] == "story":
                n += 1
            png = os.path.join(tmp, f"f{i}.png")
            frame(part, lang, iso, n, len(stories), cover).save(png)
            mp3 = os.path.join(tmp, f"a{i}.mp3")
            with open(mp3, "wb") as f:
                f.write(fetch(kit["audio"][i]))
            dur = float(part.get("seconds") or 4) + 0.35
            frames = int(dur * FPS)
            seg = os.path.join(tmp, f"s{i}.mp4")
            zoom = f"zoompan=z='min(zoom+0.0006,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps={FPS}"
            run(["ffmpeg", "-y", "-loop", "1", "-i", png, "-i", mp3, "-filter_complex",
                 f"[0:v]scale={W * 2}:{H * 2},{zoom},format=yuv420p[v];[1:a]apad=pad_dur=0.35,aresample=44100[a]",
                 "-map", "[v]", "-map", "[a]", "-t", f"{dur:.2f}", "-r", str(FPS),
                 "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-c:a", "aac", "-b:a", "128k", "-ac", "2", seg])
            segs.append(seg)
        lst = os.path.join(tmp, "list.txt")
        with open(lst, "w") as f:
            f.writelines(f"file '{s}'\n" for s in segs)
        out = os.path.join(out_dir, f"{lang}.mp4")
        run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
             "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", out])
    meta = {"lang": lang, "date": iso, "title": kit.get("title", ""), "stories": [
        {"caption": p["caption"], "url": f"{SITE}/{lang}/article/{p['slug']}" if p.get("slug") else None} for p in stories]}
    with open(os.path.join(out_dir, f"{lang}.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, ensure_ascii=False, indent=1)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", required=True)
    ap.add_argument("--date", default="")
    ap.add_argument("--out", default="out")
    ap.add_argument("--kit", default="", help="local kit JSON for testing")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    if a.kit:
        kit = json.load(open(a.kit, encoding="utf-8"))
    else:
        q = f"?lang={a.lang}" + (f"&date={a.date}" if a.date else "")
        try:
            kit = json.loads(fetch(SITE + "/api/public/video-kit" + q))
        except urllib.error.HTTPError as e:
            print(f"{a.lang}: kit not ready ({e.code})")
            sys.exit(3)
    print(render(a.lang, kit, a.out))


if __name__ == "__main__":
    main()
