"""Egen ritmotor för Övningsfabrikens övningsfilmer (1080 x 1080, 30 bilder/s, H.264).

Fristående: ingen kod från SvFF:s filmer. Varje övning beskrivs som en dict:
  area=(bredd, längd) i meter, pad=marginal, dur=sekunder,
  players=[pl(id, lag, etikett, [(t, (x, y)), ...])],
  balls=[[(t, id_eller_(x,y)), ...]],   samma källa två gånger i rad = bollen hålls
  gates=[(x, y, bredd, 'h'|'v')]         små portar (1 m), ritas som vita streck
  captions=[(t0, t1, rubrik, underrubrik)],
  counter=(t0, t1, funktion(t) -> text)  text i övre hörnet,
  title=str                               namn längst ned.

Användning:  python3 verktyg/film/egen_motor.py <modul> <funktion> <ut.mp4> [stillbild_t]
"""
import os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

S = 2                      # rita i dubbel upplösning, skala ned till 1080
W = 1080 * S
FPS = 30
HERE = os.path.dirname(os.path.abspath(__file__))
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
LOGO = os.path.join(HERE, "logo.png")

LAG = {
    "orange": ((234, 88, 12), (255, 255, 255)),
    "blue": ((37, 99, 235), (255, 255, 255)),
    "vit": ((246, 246, 246), (30, 30, 30)),
    "joker": ((250, 204, 21), (30, 30, 30)),
    "tranare": ((24, 24, 27), (255, 255, 255)),
}
GULT = (253, 224, 71)
VIT = (240, 245, 240)


def font(path, size):
    return ImageFont.truetype(path, int(size * S))


def smooth(k):
    return k * k * (3 - 2 * k)


def interp(keys, t):
    if t <= keys[0][0]:
        return keys[0][1]
    for (t0, p0), (t1, p1) in zip(keys, keys[1:]):
        if t <= t1:
            k = smooth((t - t0) / max(t1 - t0, 1e-6))
            return (p0[0] + (p1[0] - p0[0]) * k, p0[1] + (p1[1] - p0[1]) * k)
    return keys[-1][1]


def pl(pid, lag, etikett, keys):
    return {"id": pid, "lag": lag, "etikett": etikett, "keys": keys}


class Ovning:
    def __init__(self, d):
        self.d = d
        aw, ah = d["area"]
        pad = d.get("pad", 2.5)
        bx0, by0, bx1, by1 = 90, 170, 990, 900
        self.sc = min((bx1 - bx0) / (aw + 2 * pad), (by1 - by0) / (ah + 2 * pad))
        self.ox = (bx0 + bx1) / 2 - aw * self.sc / 2
        self.oy = (by0 + by1) / 2 - ah * self.sc / 2
        self.spelare = {p["id"]: p for p in d["players"]}
        self.bakgrund = self._bakgrund()

    def P(self, x, y):
        return ((self.ox + x * self.sc) * S, (self.oy + y * self.sc) * S)

    def pos(self, pid, t):
        return self.P(*interp(self.spelare[pid]["keys"], t))

    def boll_pos(self, boll, t):
        """Bollens position: vid källa-id följer bollen spelaren, annars en fast punkt."""
        if t <= boll[0][0]:
            return self._src(boll[0][1], t)
        for (t0, s0), (t1, s1) in zip(boll, boll[1:]):
            if t0 <= t <= t1:
                a = self._src(s0, t0)
                b = self._src(s1, t1)
                if s0 == s1:
                    return self._src(s0, t)
                k = smooth((t - t0) / max(t1 - t0, 1e-6))
                return (a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k)
        return self._src(boll[-1][1], t)

    def _src(self, s, t):
        if isinstance(s, str):
            return self.pos(s, t)
        return self.P(*s)

    def _bakgrund(self):
        d = self.d
        im = Image.new("RGBA", (W, W), (40, 112, 54, 255))
        dr = ImageDraw.Draw(im)
        band = 70 * S
        for i in range(0, W, band * 2):
            dr.rectangle([0, i, W, i + band], fill=(45, 121, 59, 255))
        ov = Image.new("RGBA", im.size, (0, 0, 0, 0))
        od = ImageDraw.Draw(ov)
        aw, ah = d["area"]
        lw = 3 * S
        od.rectangle([*self.P(0, 0), *self.P(aw, ah)], outline=VIT + (255,), width=lw)
        for g in d.get("gates", []):
            x, y, bredd, riktning = g
            if riktning == "h":
                od.line([*self.P(x - bredd / 2, y), *self.P(x + bredd / 2, y)], fill=(255, 255, 255, 255), width=5 * S)
            else:
                od.line([*self.P(x, y - bredd / 2), *self.P(x, y + bredd / 2)], fill=(255, 255, 255, 255), width=5 * S)
        for (x0, y0, x1, y1) in d.get("zones", []):
            od.rectangle([*self.P(x0, y0), *self.P(x1, y1)], fill=(255, 255, 255, 30))
        for ((ax, ay), (bx, by)) in d.get("lines", []):
            od.line([*self.P(ax, ay), *self.P(bx, by)], fill=(255, 255, 255, 170), width=3 * S)
        for (x, y, bredd, sida) in d.get("goals", []):
            if sida in ("up", "down"):
                dj = -1.5 if sida == "up" else 1.5
                box = [*self.P(x - bredd / 2, y), *self.P(x + bredd / 2, y + dj)]
            else:
                dj = -1.5 if sida == "left" else 1.5
                box = [*self.P(x, y - bredd / 2), *self.P(x + dj, y + bredd / 2)]
            bx0, by0, bx1, by1 = box
            box = [min(bx0, bx1), min(by0, by1), max(bx0, bx1), max(by0, by1)]
            od.rectangle(box, fill=(255, 255, 255, 70), outline=(255, 255, 255, 255), width=5 * S)
        im = Image.alpha_composite(im, ov)
        if os.path.exists(LOGO):
            logo = Image.open(LOGO).convert("RGBA")
            logo = logo.crop(logo.getbbox())
            bredd = int(min(aw * self.sc, 600) * S)
            logo = logo.resize((bredd, int(logo.height * bredd / logo.width)), Image.LANCZOS)
            a = logo.split()[3].point(lambda v: int(v * 0.22))
            wm = Image.new("RGBA", logo.size, (255, 255, 255, 0))
            wm.putalpha(a)
            cx, cy = self.P(aw / 2, ah / 2)
            im.alpha_composite(wm, (int(cx - logo.width / 2), int(cy - logo.height / 2)))
        dr = ImageDraw.Draw(im)
        dr.text((W / 2, 1040 * S), d["title"], font=font(BOLD, 30), fill=VIT, anchor="mm")
        return im

    def bild(self, t):
        d = self.d
        im = self.bakgrund.copy()
        skugga = Image.new("RGBA", im.size, (0, 0, 0, 0))
        lager = Image.new("RGBA", im.size, (0, 0, 0, 0))
        sd, ld = ImageDraw.Draw(skugga), ImageDraw.Draw(lager)
        r = 17 * S
        for boll in d.get("balls", []):
            x, y = self.boll_pos(boll, t)
            sd.ellipse([x - 8 * S + 2 * S, y - 8 * S + 3 * S, x + 8 * S + 2 * S, y + 8 * S + 3 * S], fill=(0, 0, 0, 90))
        skugga = skugga.filter(ImageFilter.GaussianBlur(3 * S))
        im = Image.alpha_composite(im, skugga)
        f = font(BOLD, 15)
        for p in sorted(self.spelare.values(), key=lambda q: interp(q["keys"], t)[1]):
            x, y = self.pos(p["id"], t)
            fyll, text = LAG[p["lag"]]
            sd2 = ImageDraw.Draw(im)
            sd2.ellipse([x - r + 3 * S, y - r + 5 * S, x + r + 3 * S, y + r + 5 * S], fill=(0, 0, 0, 90))
            ld.ellipse([x - r, y - r, x + r, y + r], fill=fyll + (255,), outline=(255, 255, 255, 255), width=2 * S)
            ld.text((x, y), p["etikett"], font=f, fill=text + (255,), anchor="mm")
        im = Image.alpha_composite(im, lager)
        if d.get("balls"):
            ballbild = Image.new("RGBA", im.size, (0, 0, 0, 0))
            bd = ImageDraw.Draw(ballbild)
            for boll in d["balls"]:
                x, y = self.boll_pos(boll, t)
                rb = 8 * S
                bd.ellipse([x - rb, y - rb, x + rb, y + rb], fill=(255, 255, 255, 255), outline=(20, 20, 20, 255), width=2 * S)
            im = Image.alpha_composite(im, ballbild)
        for (t0, t1, rubrik, underrubrik) in d.get("captions", []):
            if t0 <= t < t1:
                im = self._textruta(im, rubrik, underrubrik)
        for (t0, t1, funktion) in [c for c in d.get("counter", [])]:
            if t0 <= t < t1:
                im = self._rakning(im, funktion(t))
        return im.convert("RGB").resize((1080, 1080), Image.LANCZOS)

    def _textruta(self, im, rubrik, underrubrik):
        box = Image.new("RGBA", im.size, (0, 0, 0, 0))
        bd = ImageDraw.Draw(box)
        fh, fs = font(BOLD, 30), font(REG, 20)
        bredd = max(bd.textlength(rubrik, font=fh), bd.textlength(underrubrik, font=fs) if underrubrik else 0) / S + 60
        bredd = max(bredd, 420)
        x0, x1 = 540 - bredd / 2, 540 + bredd / 2
        y1 = 128 if underrubrik else 100
        bd.rounded_rectangle([x0 * S, 24 * S, x1 * S, y1 * S], 16 * S, fill=(12, 28, 18, 200))
        bd.text((W / 2, 56 * S), rubrik, font=fh, fill=VIT + (255,), anchor="mm")
        if underrubrik:
            bd.text((W / 2, 100 * S), underrubrik, font=fs, fill=(214, 236, 214, 255), anchor="mm")
        return Image.alpha_composite(im, box)

    def _rakning(self, im, text):
        box = Image.new("RGBA", im.size, (0, 0, 0, 0))
        bd = ImageDraw.Draw(box)
        f = font(BOLD, 22)
        bredd = bd.textlength(text, font=f) / S + 36
        bd.rounded_rectangle([(40) * S, 930 * S, (40 + bredd) * S, 974 * S], 14 * S, fill=GULT + (240,))
        bd.text(((40 + bredd / 2) * S, 952 * S), text, font=f, fill=(30, 30, 30, 255), anchor="mm")
        return Image.alpha_composite(im, box)

    def ram(self, t):
        return self.bild(t)

    def spela_in(self, ut):
        dur = self.d["dur"]
        p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                              "-s", "1080x1080", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "veryfast",
                              "-crf", "19", "-pix_fmt", "yuv420p", "-movflags", "+faststart", ut], stdin=subprocess.PIPE)
        for i in range(int(dur * FPS)):
            p.stdin.write(self.bild(i / FPS).tobytes())
        p.stdin.close()
        p.wait()
        return p.returncode


if __name__ == "__main__":
    import importlib
    modul, funk, ut = sys.argv[1], sys.argv[2], sys.argv[3]
    sys.path.insert(0, HERE)
    d = getattr(importlib.import_module(modul), funk)()
    o = Ovning(d)
    if len(sys.argv) > 4:
        o.bild(float(sys.argv[4])).save(ut)
        print("bild", ut)
    else:
        print("klart", o.spela_in(ut), ut)
