import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  INK_COLOR,
  drawGrid,
  drawGuide,
  drawStroke,
  normalizePoint,
  redrawInk,
  setupCanvas,
  type TraceStroke,
} from "@/lib/tracing";

export interface TracingCanvasHandle {
  undo: () => void;
  clear: () => void;
  getStrokeCount: () => number;
  getStrokes: () => TraceStroke[];
  getInkImage: (size?: number) => ImageData | null;
}

interface TracingCanvasProps {
  char: string;
  brushWidth: number;
  guideVisible: boolean;
  onStrokeCountChange?: (count: number) => void;
  onPractice?: () => void;
}

const TracingCanvas = forwardRef<TracingCanvasHandle, TracingCanvasProps>(function TracingCanvas(
  { char, brushWidth, guideVisible, onStrokeCountChange, onPractice },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const guideRef = useRef<HTMLCanvasElement>(null);
  const inkRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<TraceStroke[]>([]);
  const currentRef = useRef<TraceStroke | null>(null);
  const sizeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef<number | null>(null);
  const [size, setSize] = useState(0);

  const paintGuide = useCallback(() => {
    const canvas = guideRef.current;
    if (!canvas || sizeRef.current === 0) return;
    const ctx = setupCanvas(canvas, sizeRef.current);
    if (!ctx) return;
    if (guideVisible) {
      drawGuide(ctx, sizeRef.current, char);
      return;
    }
    drawGrid(ctx, sizeRef.current);
  }, [char, guideVisible]);

  const flushInk = useCallback(() => {
    rafRef.current = null;
    const canvas = inkRef.current;
    if (!canvas || sizeRef.current === 0) return;
    const ctx = setupCanvas(canvas, sizeRef.current);
    if (ctx) redrawInk(ctx, strokesRef.current, currentRef.current, sizeRef.current);
  }, []);

  const scheduleInk = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(flushInk);
  }, [flushInk]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const update = () => {
      const next = element.clientWidth;
      sizeRef.current = next;
      setSize(next);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (size === 0) return;
    paintGuide();
    flushInk();
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) paintGuide();
    });
    return () => {
      cancelled = true;
    };
  }, [size, paintGuide, flushInk]);

  useEffect(() => () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
  }, []);

  useImperativeHandle(ref, () => ({
    undo() {
      if (strokesRef.current.length === 0) return;
      strokesRef.current = strokesRef.current.slice(0, -1);
      flushInk();
      onStrokeCountChange?.(strokesRef.current.length);
    },
    clear() {
      strokesRef.current = [];
      currentRef.current = null;
      flushInk();
      onStrokeCountChange?.(0);
    },
    getStrokeCount() {
      return strokesRef.current.length;
    },
    getStrokes() {
      return strokesRef.current.map((stroke) => ({ ...stroke, points: stroke.points.map((point) => ({ ...point })) }));
    },
    getInkImage(targetSize = 128) {
      const canvas = document.createElement("canvas");
      canvas.width = targetSize;
      canvas.height = targetSize;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return null;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, targetSize, targetSize);
      const inkSize = Math.max(1, sizeRef.current || targetSize);
      const widthRatio = targetSize / inkSize;
      const strokes = [...strokesRef.current, ...(currentRef.current ? [currentRef.current] : [])];
      strokes.forEach((stroke) => drawStroke(ctx, { ...stroke, width: stroke.width * widthRatio }, targetSize));
      return ctx.getImageData(0, 0, targetSize, targetSize);
    },
  }), [flushInk, onStrokeCountChange]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    currentRef.current = {
      points: [normalizePoint(event.nativeEvent, bounds)],
      width: brushWidth,
      color: INK_COLOR,
    };
    scheduleInk();
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (pointerRef.current !== event.pointerId || !currentRef.current) return;
    event.preventDefault();
    const bounds = event.currentTarget.getBoundingClientRect();
    currentRef.current.points.push(normalizePoint(event.nativeEvent, bounds));
    scheduleInk();
  };

  const finishStroke = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (pointerRef.current !== event.pointerId) return;
    const stroke = currentRef.current;
    currentRef.current = null;
    pointerRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (stroke && stroke.points.length > 0) {
      strokesRef.current = [...strokesRef.current, stroke];
      flushInk();
      onStrokeCountChange?.(strokesRef.current.length);
      onPractice?.();
    }
  };

  const handlePointerCancel = () => {
    currentRef.current = null;
    pointerRef.current = null;
    flushInk();
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-square w-full max-w-130 overflow-hidden rounded-[6px] border-[3px] border-[#72daff] bg-white shadow-[0_4px_0_#52616c66]"
    >
      <canvas ref={guideRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <canvas
        ref={inkRef}
        className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
        role="img"
        aria-label={`${char} 的临摹书写区，可用鼠标或触屏书写`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={handlePointerCancel}
      />
    </div>
  );
});

export default TracingCanvas;
