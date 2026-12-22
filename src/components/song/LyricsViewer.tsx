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
  playing: boolean;
  canPlay: boolean;
  canStepPrevious: boolean;
  canStepNext: boolean;
  onFollowChange: (value: boolean) => void;
  onToggle: () => void;
  onStepLine: (offset: number) => void;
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
  playing,
  canPlay,
  canStepPrevious,
  canStepNext,
  onFollowChange,
  onToggle,
  onStepLine,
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
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="ba-button ba-button--sm ba-button--flat ba-button--secondary"
            onClick={() => onStepLine(-1)}
            disabled={!canStepPrevious}
          >
            上一句
          </button>
          <button
            type="button"
            className="ba-button ba-button--flat ba-button--icon"
            onClick={onToggle}
            disabled={!canPlay}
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
            onClick={() => onStepLine(1)}
            disabled={!canStepNext}
          >
            下一句
          </button>
          <button
            type="button"
            className="ba-button ba-button--sm ba-button--flat ba-button--toggle"
            aria-pressed={follow}
            onClick={() => onFollowChange(!follow)}
          >
            {follow ? "正在跟随" : "恢复跟随"}
          </button>
        </div>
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
