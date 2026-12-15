import { useEffect, useRef } from "react";
import { drawGuide, drawStroke, setupCanvas, type TraceStroke } from "@/lib/tracing";

interface WritingPreviewProps {
  char: string;
  strokes?: TraceStroke[];
}

const PREVIEW_SIZE = 168;

export default function WritingPreview({ char, strokes = [] }: WritingPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = setupCanvas(canvas, PREVIEW_SIZE);
    if (!ctx) return;
    drawGuide(ctx, PREVIEW_SIZE, char);
    strokes.forEach((stroke) => drawStroke(ctx, stroke, PREVIEW_SIZE));
  }, [char, strokes]);

  return (
    <canvas
      ref={canvasRef}
      className="aspect-square w-40 rounded-[6px] border-2 border-solid border-[#72daff] bg-white"
      role="img"
      aria-label={`${char} 的书写回顾，包含淡色底稿与已书写笔迹`}
      style={{ width: PREVIEW_SIZE, height: PREVIEW_SIZE }}
    />
  );
}
