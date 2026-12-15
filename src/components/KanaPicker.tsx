import type { CourseItem } from "@/lib/courses/types";

interface KanaPickerProps {
  items: CourseItem[];
  activeId: string;
  onSelect: (itemId: string) => void;
}

export default function KanaPicker({ items, activeId, onSelect }: KanaPickerProps) {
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
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelect(item.id)}
                  className={`ba-button ba-button--flat ba-button--toggle min-w-16 flex-col gap-0 px-3 py-2 ${active ? "text-[#2d4664]" : "text-[#466397]"}`}
                >
                  <span className="text-2xl font-bold leading-tight">{item.char}</span>
                  <span className="ba-subtle-code text-[0.7rem] font-semibold opacity-80">{item.romaji}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
