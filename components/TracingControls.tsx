import type { CSSProperties } from "react";

interface TracingControlsProps {
  canUndo: boolean;
  brushWidth: number;
  guideVisible: boolean;
  showGuideControl?: boolean;
  onUndo: () => void;
  onClear: () => void;
  onNext: () => void;
  onBrushWidthChange: (value: number) => void;
  onGuideVisibleChange: (value: boolean) => void;
}

export default function TracingControls({
  canUndo,
  brushWidth,
  guideVisible,
  showGuideControl = true,
  onUndo,
  onClear,
  onNext,
  onBrushWidthChange,
  onGuideVisibleChange,
}: TracingControlsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[7px] border border-[#dce9f2] bg-white px-4 py-3 shadow-[0_3px_9px_#2d4c720b]">
      <button type="button" className="ba-button ba-button--sm ba-button--flat ba-button--outline" onClick={onUndo} disabled={!canUndo}>
        撤销一笔
      </button>
      <button type="button" className="ba-button ba-button--sm ba-button--flat ba-button--secondary" onClick={onClear} disabled={!canUndo}>
        清空重写
      </button>
      <button type="button" className="ba-button ba-button--sm ba-button--flat" onClick={onNext}>
        换一个
      </button>
      <label className="flex min-w-[190px] flex-1 items-center gap-3 text-sm font-bold text-[#2d4664]">
        笔宽
        <input
          className="ba-range flex-1"
          type="range"
          min={2}
          max={20}
          step={1}
          value={brushWidth}
          style={{ "--ba-range-fill": `${((brushWidth - 2) / 18) * 100}%` } as CSSProperties}
          onChange={(event) => onBrushWidthChange(Number(event.target.value))}
          aria-label="笔宽"
        />
        <output className="ba-subtle-code w-6 text-right text-xs">{brushWidth}</output>
      </label>
      {showGuideControl ? (
        <label className="ba-switch text-sm">
          <input
            type="checkbox"
            checked={guideVisible}
            onChange={(event) => onGuideVisibleChange(event.target.checked)}
          />
          显示底稿
        </label>
      ) : null}
    </div>
  );
}
