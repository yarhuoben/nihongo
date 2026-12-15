import type { QuestionType } from "@/lib/test/types";

interface TypeFilterProps {
  enabledTypes: QuestionType[];
  onToggle: (type: QuestionType) => void;
  onRegenerate: () => void;
}

const options: { id: QuestionType; label: string }[] = [
  { id: "choice", label: "选择题" },
  { id: "fill", label: "填空题" },
  { id: "writing", label: "书写题" },
];

export default function TypeFilter({ enabledTypes, onToggle, onRegenerate }: TypeFilterProps) {
  return (
    <section className="ba-panel flex flex-wrap items-center gap-3">
      <fieldset className="flex flex-wrap items-center gap-4">
        <legend className="ba-title-cn mr-2 text-lg text-[#2d4c72]">题型设置</legend>
        {options.map((option) => {
          const checked = enabledTypes.includes(option.id);
          const isLastChecked = checked && enabledTypes.length === 1;
          return (
            <label key={option.id} className="flex min-h-11 cursor-pointer items-center gap-2 font-bold text-[#2d4664]">
              <input
                type="checkbox"
                checked={checked}
                disabled={isLastChecked}
                onChange={() => onToggle(option.id)}
                className="h-5 w-5 accent-[#72daff]"
                aria-label={`启用${option.label}`}
              />
              {option.label}
            </label>
          );
        })}
      </fieldset>
      <button type="button" className="ba-button ba-button--sm ba-button--flat ba-button--secondary ml-auto" onClick={onRegenerate}>
        重新生成
      </button>
      <p className="ba-help w-full">至少选择一项题型；调整后点击「重新生成」应用新题型并回到第一题。</p>
    </section>
  );
}
