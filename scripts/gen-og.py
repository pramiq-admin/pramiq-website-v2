"""Renders 1200x630 branded share cards for every route in seo.json. Run: python3 scripts/gen-og.py"""
import json, os
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "frontend", "public")
FONT = os.path.join(ROOT, "scripts", "fonts", "Inter.ttf")
W, H = 1200, 630
INK, SLATE, ROYAL, PEARL = (29, 29, 31), (66, 66, 69), (28, 63, 160), (245, 245, 247)


def font(size, weight):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_name(weight)
    return f


def wrap(draw, text, f, width, max_lines):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = f"{cur} {w}".strip()
        if draw.textlength(t, font=f) <= width:
            cur = t
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        lines[-1] = lines[-1].rstrip(",.;") + "…"
    return lines


def rounded(img, size, radius, centering=(0.5, 0.5)):
    img = ImageOps.fit(img.convert("RGB"), size, Image.LANCZOS, centering=centering)
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size[0], size[1]], radius, fill=255)
    return img, mask


def card(r, logo):
    im = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(im)
    text_w = 600 if r.get("src") or r.get("team") else 1000
    if r.get("team"):
        for i, p in enumerate(r["team"]):
            ph, m = rounded(Image.open(PUB + p), (150, 390), 24, (0.5, 0.25))
            im.paste(ph, (670 + i * 162, 120), m)
    elif r.get("src"):
        size = (420, 520) if r.get("portrait") else (470, 520)
        ph, m = rounded(Image.open(PUB + r["src"]), size, 28, (0.5, 0.3) if r.get("portrait") else (0.5, 0.5))
        im.paste(ph, (W - size[0] - 56, 55), m)
    else:
        d.rounded_rectangle([0, H - 14, W, H], 0, fill=ROYAL)
    y = 72
    d.text((64, y), r["overline"].upper(), font=font(20, "SemiBold"), fill=ROYAL)
    y += 50
    hf = font(64 if len(r["heading"]) < 28 else 52, "Bold")
    for line in wrap(d, r["heading"], hf, text_w, 3):
        d.text((62, y), line, font=hf, fill=INK)
        y += int(hf.size * 1.12)
    sub = r.get("sub")
    if sub:
        y += 18
        sf = font(26, "Regular")
        for line in wrap(d, sub, sf, text_w - 20, 3):
            d.text((64, y), line, font=sf, fill=SLATE)
            y += 38
    lw = 200
    lg = logo.resize((lw, int(logo.height * lw / logo.width)), Image.LANCZOS)
    im.paste(lg, (60, H - lg.height - 52), lg)
    return im


def main():
    data = json.load(open(os.path.join(ROOT, "frontend", "src", "data", "seo.json")))
    logo = Image.open(os.path.join(PUB, "brand", "pramiq-logo-live.webp")).convert("RGBA")
    os.makedirs(os.path.join(PUB, "og"), exist_ok=True)
    for r in data["routes"]:
        card(r, logo).save(PUB + r["og"], "JPEG", quality=86, optimize=True, progressive=True)
    print("cards:", len(data["routes"]))
    a, b = logo.getbbox()[2] - int(logo.width * 0.42), logo.getbbox()
    iq = logo.crop((a, b[1], b[2], b[3]))
    icon = Image.new("RGB", (180, 180), "white")
    iq.thumbnail((132, 132), Image.LANCZOS)
    icon.paste(iq, ((180 - iq.width) // 2, (180 - iq.height) // 2), iq)
    icon.save(os.path.join(PUB, "apple-touch-icon.png"))


main()
