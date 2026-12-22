import type { SongLyricLine, SongLyricSection } from "@/lib/courses/types";
import { findActiveSectionIndex } from "@/lib/song/lyrics";

interface LyricLineProps {
  line: SongLyricLine;
  currentTime: number;
  active: boolean;
  showRomaji: boolean;
  showTranslation: boolean;
  onLineClick: (line: SongLyricLine) => void;
  onSectionClick: (section: SongLyricSection) => void;
}

export default function LyricLine({
  line,
  currentTime,
  active,
  showRomaji,
  showTranslation,
  onLineClick,
  onSectionClick,
}: LyricLineProps) {
  const activeSectionIndex = active ? findActiveSectionIndex(line, currentTime) : -1;
  const lineLabel = line.translation || line.sections.flatMap(section => section.words.map(word => word.text)).join("");

  return (
    <div className={`ba-lyric-line ${active ? "ba-lyric-line--active" : ""}`}>
      {line.sections.length > 1 ? (
        <div className="mb-2 flex justify-end">
          <button type="button" className="ba-button ba-button--sm ba-button--flat ba-button--secondary flex items-center gap-1" onClick={() => onLineClick(line)} aria-label={`播放整句：${lineLabel}`} title="播放整句">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="#2d4664" />
              <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="#168dc3" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      ) : null}
      <div className="flex flex-wrap items-center justify-center gap-x-0.5 gap-y-2">
        {line.sections.map((section, sectionIndex) => {
          const sectionActive = active && sectionIndex === activeSectionIndex;
          const sectionLabel = section.words.map(word => word.text).join("");
          return (
            <button
              key={`${line.id}-section-${sectionIndex}`}
              type="button"
              className={`ba-lyric-word flex flex-col items-center justify-center gap-x-1 gap-y-1 ${sectionActive ? "ba-lyric-word--active" : ""}`}
              onClick={() => onSectionClick(section)}
              aria-label={`播放片段：${sectionLabel}`}
              title={`播放片段：${sectionLabel}`}
            >
              <span className="flex flex-wrap items-end justify-center gap-x-1 gap-y-1">
                {section.words.map((word, wordIndex) => (
                  <span key={`${line.id}-section-${sectionIndex}-word-${wordIndex}`} className="grid grid-cols-[auto_auto] grid-rows-[auto_auto] place-items-center gap-x-1 gap-y-0.5">
                    {showRomaji && word.romaji ? (
                      <span className="ba-subtle-code col-start-1 row-start-1 text-center text-xs font-bold leading-none opacity-80">{word.romaji}</span>
                    ) : null}
                    <span className="col-start-1 row-start-2 text-2xl font-bold leading-tight">{word.text}</span>
                    {showTranslation && word.translation ? (
                      <span className="col-start-2 row-start-2 self-end whitespace-nowrap text-xs font-bold leading-none text-[#466397]">{word.translation}</span>
                    ) : null}
                  </span>
                ))}
              </span>
              {showTranslation && line.sections.length > 1 && section.translation ? (
                <span className="flex w-full items-center gap-2">
                  <span className="h-0.5 flex-1 bg-[#dce9f2]" />
                  <span className="shrink-0 whitespace-nowrap text-xs font-bold leading-none text-[#466397]">{section.translation}</span>
                  <span className="h-0.5 flex-1 bg-[#dce9f2]" />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      {showTranslation && line.translation ? <p className="mt-2 text-center text-sm font-bold text-[#4c5866]">{line.translation}</p> : null}
    </div>
  );
}
