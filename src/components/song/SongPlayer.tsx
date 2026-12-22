import type { CSSProperties } from "react";
import { clamp, formatTime } from "@/lib/song/lyrics";

interface SongPlayerProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
}

export default function SongPlayer({ currentTime, duration, onSeek }: SongPlayerProps) {
  const max = duration || 0;
  const progress = max > 0 ? clamp((currentTime / max) * 100, 0, 100) : 0;
  const canSeek = max > 0;

  return (
    <section className="ba-panel flex flex-col gap-4">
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
        <span className="ba-subtle-code whitespace-nowrap text-sm font-bold text-[#2d4664]">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </label>
    </section>
  );
}
