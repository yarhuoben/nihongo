import type { Course, CourseItem } from "@/lib/courses/types";

type KanaPair = readonly [char: string, romaji: string];

function toKatakana(char: string): string {
  return Array.from(char)
    .map((glyph) => {
      const code = glyph.codePointAt(0) ?? 0;
      return code >= 0x3041 && code <= 0x3096 ? String.fromCodePoint(code + 0x60) : glyph;
    })
    .join("");
}

export function defineKanaCourse(
  config: Pick<Course, "id" | "title" | "description" | "badge" | "tracing" | "video" | "practice"> & {
    category?: Course["category"];
  },
  pairs?: readonly KanaPair[],
): Course {
  const items: CourseItem[] = (pairs ?? []).flatMap(([char, romaji]) => {
    const katakana = toKatakana(char);
    return [
      { id: `${romaji}-hira`, char, romaji, type: "hira" as const },
      ...(katakana !== char
        ? [{ id: `${romaji}-kata`, char: katakana, romaji, type: "kata" as const }]
        : []),
    ];
  });
  return {
    ...config,
    category: config.category ?? "kana",
    kind: "tracing",
    tracing: config.tracing ?? {},
    items,
  };
}
