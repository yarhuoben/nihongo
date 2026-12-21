import { useEffect, useRef } from "react";
import type { SongLyricLine, SongLyricSection } from "@/lib/courses/types";
import LyricLine from "@/components/song/LyricLine";

interface LyricsViewerProps {
  lines: SongLyricLine[];
  currentTime: number;
  activeLineIndex: number;
  showRomaji: boolean;
  showTranslation: boolean;
  follow: boolean;
  onFollowChange: (value: boolean) => void;
  onLineClick: (line: SongLyricLine) => void;
  onSectionClick: (section: SongLyricSection) => void;
}

export default function LyricsViewer({
  lines,
  currentTime,
  activeLineIndex,
  showRomaji,
  showTranslation,
  follow,
  onFollowChange,
  onLineClick,
  onSectionClick,
}: LyricsViewerProps) {
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!follow || activeLineIndex < 0) return;
    lineRefs.current[activeLineIndex]?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [activeLineIndex, follow]);

  return (
    <section className="ba-panel flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="ba-title-cn m-0 text-lg text-[#2d4c72]">滚动歌词</h2>
        <span className="ba-tag ba-subtle-code">{lines.length} 句</span>
        <button
          type="button"
          className="ba-button ba-button--sm ba-button--flat ba-button--toggle ml-auto"
          aria-pressed={follow}
          onClick={() => onFollowChange(!follow)}
        >
          {follow ? "正在跟随" : "恢复跟随"}
        </button>
      </div>
      <div
        className="ba-song-lyrics"
        onWheel={() => onFollowChange(false)}
        onTouchStart={() => onFollowChange(false)}
      >
        {lines.map((line, index) => (
          <div
            key={line.id}
            ref={element => {
              lineRefs.current[index] = element;
            }}
          >
            <LyricLine
              line={line}
              currentTime={currentTime}
              active={index === activeLineIndex}
              showRomaji={showRomaji}
              showTranslation={showTranslation}
              onLineClick={onLineClick}
              onSectionClick={onSectionClick}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
