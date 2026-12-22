import type { SongLyricDraft, SongLyricInput, SongLyricLine, SongLyricSection, SongLyricSectionDraft, SongWord } from "@/lib/courses/types";

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

const LRC_LINE_PATTERN = /^\[(\d{1,2}):(\d{1,2}(?:\.\d+)?)\]\s*(.*)$/;
const DEFAULT_LINE_DURATION = 4.8;

export function parseLrcLine(input: string, index: number): SongLyricDraft | null {
  const match = input.trim().match(LRC_LINE_PATTERN);
  if (!match) {
    console.error("歌词时间戳格式无效", input);
    return null;
  }

  const minutes = Number(match[1]);
  const seconds = Number(match[2]);
  const text = match[3].trim();
  if (!text) return null;

  const start = minutes * 60 + seconds;

  return {
    id: `lrc-line-${index + 1}`,
    start,
    sections: [
      {
        words: [
          {
            text,
            romaji: "",
          },
        ],
      },
    ],
  };
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function sectionStart(section: SongLyricSectionDraft): number | null {
  return isFiniteNumber(section.start) ? section.start : null;
}

function sectionEnd(section: SongLyricSectionDraft): number | null {
  return isFiniteNumber(section.end) ? section.end : null;
}

function normalizeSections(drafts: SongLyricSectionDraft[], lineStart: number, lineEnd: number): SongLyricSection[] {
  const sorted = [...drafts].sort((a, b) => (sectionStart(a) ?? Infinity) - (sectionStart(b) ?? Infinity));

  return sorted.map((section, index) => {
    const previousEnd = index === 0 ? lineStart : sorted.slice(0, index).reduce((result, item) => Math.max(result, sectionEnd(item) ?? lineStart), lineStart);
    const nextStart = sorted.slice(index + 1).reduce<number | null>((result, item) => {
      const start = sectionStart(item);
      if (start === null) return result;
      return result === null ? start : Math.min(result, start);
    }, null);

    const start = sectionStart(section) ?? previousEnd;
    const explicitEnd = sectionEnd(section);
    const fallbackEnd = nextStart ?? lineEnd;
    const end = Math.max(start, Math.min(explicitEnd ?? fallbackEnd, lineEnd));

    const normalizedWords: SongWord[] = section.words.map((word: SongWord) => ({
      ...word,
      romaji: word.romaji ?? "",
    }));
    const words =
      normalizedWords.length === 1 && section.translation
        ? normalizedWords.map(({ text, romaji }) => ({
            text,
            romaji,
          }))
        : normalizedWords;

    return {
      start,
      end,
      words,
      translation: section.translation,
    };
  });
}

export function normalizeLyrics(inputs: SongLyricInput[]): SongLyricLine[] {
  const lines = inputs
    .map((item, index) => (typeof item === "string" ? parseLrcLine(item, index) : item))
    .filter((line): line is SongLyricDraft => line !== null)
    .map(line => {
      const firstSectionStart = line.sections
        .map(section => sectionStart(section))
        .filter((value): value is number => value !== null)
        .sort((a, b) => a - b)[0];
      return {
        ...line,
        start: isFiniteNumber(line.start) ? line.start : (firstSectionStart ?? 0),
      };
    })
    .sort((a, b) => a.start - b.start);

  return lines.map((line, index) => {
    const nextStart = lines[index + 1]?.start;
    const explicitEnd = isFiniteNumber(line.end) && line.end > line.start ? line.end : null;
    const inferredEnd = explicitEnd ?? (typeof nextStart === "number" && nextStart > line.start ? nextStart : line.start + DEFAULT_LINE_DURATION);

    return {
      id: line.id,
      start: line.start,
      end: inferredEnd,
      sections: normalizeSections(line.sections, line.start, inferredEnd),
      translation: line.translation,
    };
  });
}

export function findActiveLineIndex(lines: SongLyricLine[], time: number): number {
  if (lines.length === 0) return -1;
  let low = 0;
  let high = lines.length - 1;
  let result = -1;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    if (lines[middle].start <= time) {
      result = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  return result;
}

export function findActiveSectionIndex(line: SongLyricLine, time: number): number {
  let result = -1;
  line.sections.forEach((section, index) => {
    if (section.start <= time && time <= section.end) result = index;
  });
  return result;
}

export function normalizeSectionRange(section: SongLyricSection): { start: number; end: number } {
  return { start: section.start, end: section.end };
}
