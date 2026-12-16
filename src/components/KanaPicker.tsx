import type { CourseItem } from "@/lib/courses/types";

interface KanaPickerProps {
  items: CourseItem[];
  activeId: string;
  completedIds?: ReadonlySet<string>;
  onSelect: (itemId: string) => void;
}

export default function KanaPicker({ items, activeId, completedIds, onSelect }: KanaPickerProps) {
  const hiraItems = items.filter((item) => item.type !== "kata");
  const kataItems = items.filter((item) => item.type === "kata");
  const groups = kataItems.length > 0 ? ([["平假名", hiraItems], ["片假名", kataItems]] as const) : ([["假名", hiraItems]] as const);

  return (
    <div className="flex flex-col gap-3">
      {groups.map(([label, groupItems]) => (
        <div key={label} className="flex flex-col gap-2">
          <span className="ba-tag self-start">{label}</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label={`本课${label}`}>
            {groupItems.map((item) => {
              const active = item.id === activeId;
              const completed = completedIds?.has(item.id) ?? false;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  aria-label={`${item.char}（${item.romaji}）${completed ? "，已完成" : ""}`}
                  title={completed ? "已完成" : undefined}
                  onClick={() => onSelect(item.id)}
                  className={`ba-button ba-button--flat ba-button--toggle relative min-w-16 flex-col gap-0 px-3 py-2 ${active ? "text-[#2d4664]" : "text-[#466397]"}`}
                >
                  <span className="text-2xl font-bold leading-tight">{item.char}</span>
                  <span className="ba-subtle-code text-[0.7rem] font-semibold opacity-80">{item.romaji}</span>
                  {completed ? (
                    <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#2d7d55] text-[0.6rem] font-bold leading-none text-white" aria-hidden="true">
                      ✓
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
