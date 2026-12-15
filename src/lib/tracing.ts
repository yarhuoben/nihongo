export interface TracePoint {
  x: number;
  y: number;
}

export interface TraceStroke {
  points: TracePoint[];
  width: number;
  color: string;
}

export const INK_COLOR = "#2d4664";

const GUIDE_FONT_STACK = '"Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif';

export function normalizePoint(event: PointerEvent, rect: DOMRect): TracePoint {
  return {
    x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
    y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
  };
}

export function setupCanvas(canvas: HTMLCanvasElement, cssSize: number): CanvasRenderingContext2D | null {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const pixels = Math.max(1, Math.round(cssSize * ratio));
  if (canvas.width !== pixels || canvas.height !== pixels) {
    canvas.width = pixels;
    canvas.height = pixels;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx;
}

export function drawGrid(ctx: CanvasRenderingContext2D, size: number): void {
  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = "#b7d9ea";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.moveTo(0, 0);
  ctx.lineTo(size, size);
  ctx.moveTo(size, 0);
  ctx.lineTo(0, size);
  ctx.stroke();

  ctx.strokeStyle = "#72daff";
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, size - 3, size - 3);
}

export function drawGuide(ctx: CanvasRenderingContext2D, size: number, char: string): void {
  drawGrid(ctx, size);

  const glyphs = Array.from(char);
  ctx.fillStyle = "#c7e3f2";
  ctx.textBaseline = "middle";
  if (glyphs.length <= 1) {
    ctx.textAlign = "center";
    ctx.font = `700 ${Math.round(size * 0.7)}px ${GUIDE_FONT_STACK}`;
    ctx.fillText(char, size / 2, size / 2 + size * 0.02);
    return;
  }

  const smallSize = Math.round(size * 0.54);
  const baseSize = Math.round(size * 0.66);
  ctx.font = `700 ${baseSize}px ${GUIDE_FONT_STACK}`;
  const baseWidth = ctx.measureText(glyphs[0]).width;
  ctx.font = `700 ${smallSize}px ${GUIDE_FONT_STACK}`;
  const smallWidth = ctx.measureText(glyphs.slice(1).join("")).width;
  const totalWidth = baseWidth + smallWidth;
  const scale = Math.min(1, (size * 0.82) / totalWidth);
  const finalBase = Math.max(10, baseSize * scale);
  const finalSmall = Math.max(8, smallSize * scale);
  const startX = (size - (baseWidth + smallWidth) * scale) / 2;

  ctx.textAlign = "left";
  ctx.font = `700 ${finalBase}px ${GUIDE_FONT_STACK}`;
  ctx.fillText(glyphs[0], startX, size / 2 + size * 0.02);
  ctx.font = `700 ${finalSmall}px ${GUIDE_FONT_STACK}`;
  ctx.fillText(glyphs.slice(1).join(""), startX + baseWidth * scale, size * 0.68);
}

export function drawStroke(ctx: CanvasRenderingContext2D, stroke: TraceStroke, size: number): void {
  const points = stroke.points;
  if (points.length === 0) return;
  ctx.strokeStyle = stroke.color;
  ctx.lineWidth = stroke.width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  if (points.length === 1) {
    ctx.arc(points[0].x * size, points[0].y * size, stroke.width / 2, 0, Math.PI * 2);
    ctx.fillStyle = stroke.color;
    ctx.fill();
    return;
  }
  ctx.moveTo(points[0].x * size, points[0].y * size);
  for (let i = 1; i < points.length - 1; i += 1) {
    const current = points[i];
    const next = points[i + 1];
    ctx.quadraticCurveTo(current.x * size, current.y * size, ((current.x + next.x) / 2) * size, ((current.y + next.y) / 2) * size);
  }
  const last = points[points.length - 1];
  ctx.lineTo(last.x * size, last.y * size);
  ctx.stroke();
}

export function redrawInk(ctx: CanvasRenderingContext2D, strokes: TraceStroke[], current: TraceStroke | null, size: number): void {
  ctx.clearRect(0, 0, size, size);
  strokes.forEach(stroke => drawStroke(ctx, stroke, size));
  if (current) drawStroke(ctx, current, size);
}
