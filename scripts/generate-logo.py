"""生成霓虹档案程序唯一主标题标志（复刻技能品牌标志生成器算法）。"""

from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
BRAND = Path("C:/Users/21069/.codebuddy/skills/ba-frontend-style/assets/brand-logo")
FONT_PATH = Path("C:/Windows/Fonts/msyhbd.ttc")
LEFT = "霓虹"
RIGHT = "档案"
FONT_SIZE = 84
TILT = -0.4
BASE = 170
HEIGHT = 250


def metrics(font: ImageFont.FreeTypeFont, text: str) -> tuple[float, float, float]:
    box = font.getbbox(text, anchor="ls")
    return float(box[2] - box[0]), float(-box[1]), float(box[3])


def sheared_text_layer(width: int, text: str, x: float, font: ImageFont.FreeTypeFont) -> Image.Image:
    layer = Image.new("RGBA", (width, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    draw.text((x, BASE), text, font=font, fill=(0, 0, 0, 255), anchor="ls")
    return layer.transform((width, HEIGHT), Image.Transform.AFFINE, (1, TILT, 0, 0, 1, 0))


def main() -> None:
    font = ImageFont.truetype(str(FONT_PATH), FONT_SIZE, index=0)
    left_width, _, left_descent = metrics(font, LEFT)
    right_width, right_ascent, _ = metrics(font, RIGHT)
    wl = left_width - (BASE + left_descent) * TILT
    wr = right_width + (BASE - right_ascent) * TILT
    middle = max(450, wl + 10)
    width = int(middle + max(450, wr + 10))

    canvas = Image.new("RGBA", (int(width), HEIGHT), (0, 0, 0, 0))

    left_layer = sheared_text_layer(canvas.width, LEFT, middle - left_width, font)
    left_pixels = left_layer.load()
    for y in range(HEIGHT):
        for x in range(canvas.width):
            alpha = left_pixels[x, y][3]
            if alpha:
                canvas.putpixel((x, y), (18, 138, 250, alpha))

    halo_x = int(middle - 140)
    halo = Image.open(BRAND / "halo.png").convert("RGBA").resize((250, 250))
    canvas.alpha_composite(halo, (halo_x, 0))

    right_mask = sheared_text_layer(canvas.width, RIGHT, middle, font).getchannel("A")
    carved = right_mask.filter(ImageFilter.MaxFilter(13))
    alpha = ImageChops.subtract(canvas.getchannel("A"), carved)
    canvas.putalpha(alpha)

    right_layer = sheared_text_layer(canvas.width, RIGHT, middle, font)
    dark = Image.new("RGBA", canvas.size, (43, 43, 43, 0))
    dark.putalpha(right_layer.getchannel("A"))
    canvas.alpha_composite(dark)

    cut = Image.new("L", canvas.size, 0)
    draw = ImageDraw.Draw(cut)
    polygon = [(halo_x + px / 2, py / 2) for px, py in [(284, 136), (321, 153), (159, 410), (148, 403)]]
    draw.polygon(polygon, fill=255)
    canvas.putalpha(ImageChops.subtract(canvas.getchannel("A"), cut))

    cross = Image.open(BRAND / "cross.png").convert("RGBA").resize((250, 250))
    canvas.alpha_composite(cross, (halo_x, 0))

    bbox = canvas.getchannel("A").getbbox()
    if bbox is None:
        raise RuntimeError("标志内容为空")
    pad = 10
    out = canvas.crop((max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(canvas.width, bbox[2] + pad), min(HEIGHT, bbox[3] + pad)))
    target = ROOT / "public/brand/logo-v2.png"
    target.parent.mkdir(parents=True, exist_ok=True)
    out.save(target)
    print(f"saved {target} ({out.width}x{out.height})")


if __name__ == "__main__":
    main()
