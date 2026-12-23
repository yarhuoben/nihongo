"""生成 BA 风格的方形 App 图标，供 PWA manifest 使用。

输出：
  public/brand/icon-192.png
  public/brand/icon-512.png
  public/brand/icon-512-maskable.png
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = Path("public/brand")
FONT_PATH = Path("C:/Windows/Fonts/arialbd.ttf")

NAVY = "#2d4c72"
INK = "#2d4664"
CYAN = "#72daff"
CYAN_DEEP = "#168dc3"
YELLOW = "#ffd340"
PALE = "#eaf4ff"
WHITE = "#ffffff"
TEXT = "zako"


def draw_centered_text(draw, text, cx, cy, font, fill, stroke_width, stroke_fill, shadow_offset):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx = cx - tw / 2 - bbox[0]
    ty = cy - th / 2 - bbox[1]
    if shadow_offset:
        draw.text(
            (tx + shadow_offset[0], ty + shadow_offset[1]),
            text,
            font=font,
            fill=(20, 38, 64, 120),
        )
    draw.text(
        (tx, ty),
        text,
        font=font,
        fill=fill,
        stroke_width=stroke_width,
        stroke_fill=stroke_fill,
    )


def build_icon(size: int, maskable: bool = False) -> Image.Image:
    scale = 4
    canvas = size * scale
    img = Image.new("RGBA", (canvas, canvas), (0, 0, 0, 0))

    # 背景：藏青到深蓝的纵向渐变，圆角矩形
    top = (45, 76, 114, 255)
    bottom = (30, 52, 86, 255)
    bg = Image.new("RGBA", (canvas, canvas), (0, 0, 0, 0))
    bg_draw = ImageDraw.Draw(bg)
    for y in range(canvas):
        t = y / canvas
        color = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(4))
        bg_draw.line([(0, y), (canvas, y)], fill=color)
    radius = int(canvas * (0.22 if not maskable else 0))
    mask = Image.new("L", (canvas, canvas), 0)
    mask_draw = ImageDraw.Draw(mask)
    if radius:
        mask_draw.rounded_rectangle([0, 0, canvas - 1, canvas - 1], radius=radius, fill=255)
    else:
        mask_draw.rectangle([0, 0, canvas - 1, canvas - 1], fill=255)
    img.paste(bg, (0, 0), mask)
    draw = ImageDraw.Draw(img)

    # 斜切天蓝大色块（BA 分层斜面）
    draw.polygon(
        [(0, 0), (canvas * 0.62, 0), (canvas * 0.24, canvas), (0, canvas)],
        fill=(114, 218, 255, 70),
    )
    draw.polygon(
        [(canvas * 0.78, 0), (canvas, 0), (canvas, canvas * 0.42), (canvas * 0.56, canvas * 0.42)],
        fill=(114, 218, 255, 45),
    )

    # 几何底纹：细网格线 + 十字星点
    grid = canvas // 12
    for x in range(grid, canvas, grid):
        draw.line([(x, 0), (x, canvas)], fill=(255, 255, 255, 18), width=max(1, scale // 2))
    for y in range(grid, canvas, grid):
        draw.line([(0, y), (canvas, y)], fill=(255, 255, 255, 18), width=max(1, scale // 2))
    for cx, cy in [(0.14, 0.18), (0.86, 0.24), (0.82, 0.78), (0.18, 0.84)]:
        px, py = canvas * cx, canvas * cy
        r = canvas * 0.018
        draw.line([(px - r, py), (px + r, py)], fill=(255, 255, 255, 110), width=max(1, scale // 2))
        draw.line([(px, py - r), (px, py + r)], fill=(255, 255, 255, 110), width=max(1, scale // 2))

    # 底部斜切天蓝色带 + 黄色点缀
    draw.polygon(
        [(0, canvas * 0.86), (canvas, canvas * 0.76), (canvas, canvas), (0, canvas)],
        fill=CYAN,
    )
    draw.polygon(
        [(0, canvas * 0.86), (canvas * 0.36, canvas * 0.825), (canvas * 0.30, canvas), (0, canvas)],
        fill=CYAN_DEEP,
    )
    draw.polygon(
        [(canvas * 0.72, canvas * 0.79), (canvas * 0.86, canvas * 0.77),
         (canvas * 0.83, canvas * 0.86), (canvas * 0.69, canvas * 0.88)],
        fill=YELLOW,
    )

    # 中央斜切底牌（浅色平行四边形 + 天蓝描边）
    pad = 0.78 if maskable else 1.0
    center_x = canvas * 0.5
    center_y = canvas * (0.44 if maskable else 0.43)
    plate_w = canvas * 0.68 * pad
    plate_h = canvas * 0.42 * pad
    skew = canvas * 0.03 * pad
    plate = [
        (center_x - plate_w / 2 + skew, center_y - plate_h / 2),
        (center_x + plate_w / 2 + skew, center_y - plate_h / 2),
        (center_x + plate_w / 2 - skew, center_y + plate_h / 2),
        (center_x - plate_w / 2 - skew, center_y + plate_h / 2),
    ]
    draw.polygon(plate, fill=PALE)
    draw.polygon(plate, outline=CYAN_DEEP, width=max(2, int(canvas * 0.012)))

    # 中央文字 zako
    font_size = int(canvas * 0.23 * pad)
    font = ImageFont.truetype(str(FONT_PATH), font_size)
    stroke = max(2, int(canvas * 0.014))
    draw_centered_text(
        draw, TEXT, center_x, center_y, font,
        WHITE, stroke, NAVY, (canvas * 0.006, canvas * 0.010),
    )

    # 外框描边（非 maskable）
    if radius:
        draw.rounded_rectangle(
            [0, 0, canvas - 1, canvas - 1],
            radius=radius,
            outline=(255, 255, 255, 120),
            width=max(1, scale),
        )

    return img.resize((size, size), Image.LANCZOS)


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    targets = [
        ("icon-192.png", 192, False),
        ("icon-512.png", 512, False),
        ("icon-512-maskable.png", 512, True),
    ]
    for name, size, maskable in targets:
        path = OUT_DIR / name
        build_icon(size, maskable).save(path, "PNG")
        print(f"WROTE {path} ({size}x{size})")


if __name__ == "__main__":
    main()
