import type { CSSProperties } from "react";
import type { SongLyricLine } from "@/lib/courses/types";
import { clamp, formatTime } from "@/lib/song/lyrics";

interface SongPlayerProps {
  playing: boolean;
  currentTime: number;
  duration: number;
  lines: SongLyricLine[];
  activeLineIndex: number;
  onToggle: () => void;
  onSeek: (time: number) => void;
  onStepLine: (offset: number) => void;
}

export default function SongPlayer({
  playing,
  currentTime,
  duration,
  lines,
  activeLineIndex,
  onToggle,
  onSeek,
  onStepLine,
}: SongPlayerProps) {
  const max = duration || 0;
  const progress = max > 0 ? clamp((currentTime / max) * 100, 0, 100) : 0;
  const canSeek = max > 0;

  return (
    <section className="ba-panel flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="ba-button ba-button--flat ba-button--icon"
          onClick={onToggle}
          disabled={!canSeek}
          aria-label={playing ? "暂停歌曲" : "播放歌曲"}
          title={playing ? "暂停" : "播放"}
        >
          {playing ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="#2d4664" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="#2d4664" />
            </svg>
          )}
        </button>
        <button
          type="button"
          className="ba-button ba-button--sm ba-button--flat ba-button--secondary"
          onClick={() => onStepLine(-1)}
          disabled={activeLineIndex <= 0}
        >
          上一句
        </button>
        <button
          type="button"
          className="ba-button ba-button--sm ba-button--flat ba-button--secondary"
          onClick={() => onStepLine(1)}
          disabled={activeLineIndex < 0 || activeLineIndex >= lines.length - 1}
        >
          下一句
        </button>
        <span className="ba-subtle-code ml-auto text-sm font-bold text-[#2d4664]">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>

      <label className="flex flex-wrap items-center gap-3 text-sm font-bold text-[#466397]">
        进度
        <input
          className="ba-range flex-1"
          type="range"
          min={0}
          max={max || 1}
          step={0.1}
          value={Math.min(currentTime, max || 1)}
          disabled={!canSeek}
          style={{ "--ba-range-fill": `${progress}%` } as CSSProperties}
          onChange={event => onSeek(Number(event.target.value))}
          aria-label="歌曲播放进度"
        />
      </label>
    </section>
  );
}
