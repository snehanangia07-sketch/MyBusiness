"""
Prepare the Eka designs image assets from the single source photograph.

The business already has a logo (the script wordmark on its product card), so
nothing here draws a new one - this only recovers the existing mark from the
photo and prepares the photo itself for the web.

Run from the project root:  python tools/build_images.py
"""

from pathlib import Path

from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "source" / "eka-designs-card.jpg"
OUT = ROOT / "images"

# The card sits at an angle in the photograph; this levels the script baseline.
CARD_ANGLE = -18.6
WINE = (58, 11, 30)  # --wine, so the photo's dark surround meets the page seamlessly


def clamp01(v):
    return 0.0 if v < 0.0 else (1.0 if v > 1.0 else v)


def luminance(r, g, b):
    return 0.299 * r + 0.587 * g + 0.114 * b


def build_wordmark(photo):
    """Lift the white script + gold butterfly off the crimson band, onto alpha."""
    band = photo.crop((60, 100, 900, 620)).rotate(
        CARD_ANGLE, resample=Image.BICUBIC, expand=True
    )
    mark = band.crop((150, 150, 670, 340)).convert("RGB")
    w, h = mark.size
    src = mark.load()

    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    dst = out.load()

    # The butterfly has dark wing veins that luminance keying would punch holes
    # in, so that patch is keyed on distance-from-crimson instead.
    bfly = (145, 4, 220, 70)
    cr, cg, cb = 99, 5, 23  # sampled crimson of the printed band

    for y in range(h):
        for x in range(w):
            r, g, b = src[x, y]
            lum = luminance(r, g, b)
            alpha = clamp01((lum - 70.0) / 80.0)

            if bfly[0] <= x < bfly[2] and bfly[1] <= y < bfly[3]:
                dist = ((r - cr) ** 2 + (g - cg) ** 2 + (b - cb) ** 2) ** 0.5
                alpha = max(alpha, clamp01((dist - 45.0) / 55.0))

            if alpha <= 0:
                continue

            # The printed script is a dull cream. Push the low-saturation text
            # pixels toward white so the mark stays crisp at small sizes; the
            # saturated butterfly keeps its own colour.
            sat = max(r, g, b) - min(r, g, b)
            if sat < 55:
                k = 0.72
                r = int(round(r + (255 - r) * k))
                g = int(round(g + (255 - g) * k))
                b = int(round(b + (255 - b) * k))

            dst[x, y] = (r, g, b, int(round(alpha * 255)))

    out.save(OUT / "eka-wordmark.png", optimize=True)
    return out


def build_hero(photo):
    """Crop to the card, lift the exposure, and seat it on the wine ground."""
    card = photo.crop((40, 110, 1180, 1530))
    card = ImageEnhance.Brightness(card).enhance(1.22)
    card = ImageEnhance.Contrast(card).enhance(1.10)
    card = ImageEnhance.Color(card).enhance(1.06)

    w, h = card.size
    target_w = 1000
    card = card.resize((target_w, round(h * target_w / w)), Image.LANCZOS)

    w, h = card.size
    px = card.load()
    wr, wg, wb = WINE

    # Fade the photo's near-black surround into the page colour so the hero has
    # no visible image edge.
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            t = clamp01((luminance(r, g, b) - 18.0) / 42.0)
            if t < 1.0:
                px[x, y] = (
                    int(round(wr + (r - wr) * t)),
                    int(round(wg + (g - wg) * t)),
                    int(round(wb + (b - wb) * t)),
                )

    card.save(OUT / "eka-bracelets.jpg", quality=86, optimize=True, progressive=True)
    return card


def build_favicon(hero):
    """A square of the beads themselves - no new mark invented."""
    w, h = hero.size
    side = min(w, h) // 2
    left = (w - side) // 2
    top = int(h * 0.46)
    hero.crop((left, top, left + side, top + side)).resize(
        (180, 180), Image.LANCZOS
    ).save(OUT / "favicon.png", optimize=True)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    photo = Image.open(SRC).convert("RGB")
    build_wordmark(photo)
    hero = build_hero(photo)
    build_favicon(hero)
    for f in sorted(OUT.iterdir()):
        print(f"{f.name:24} {f.stat().st_size / 1024:7.1f} KB")


if __name__ == "__main__":
    main()
