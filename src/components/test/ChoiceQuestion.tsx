import { useState } from "react";
import type { ChoiceQuestion as ChoiceQuestionType } from "@/lib/test/types";
import AudioPromptButton from "@/components/test/AudioPromptButton";

interface ChoiceQuestionProps {
  question: ChoiceQuestionType;
  hintVisible: boolean;
  onAnswered: (answer: { value: string; correct: boolean }) => void;
}

export default function ChoiceQuestion({ question, hintVisible, onAnswered }: ChoiceQuestionProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const audioPrompt = question.subtype === "romaji-kana" && question.promptMode === "audio";

  const handleSelect = (optionId: string) => {
    const option = question.options.find((item) => item.id === optionId);
    setSelectedId(optionId);
    onAnswered({ value: option?.label ?? "", correct: optionId === question.answerOptionId });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="text-center">
        <p className="ba-subtle-code m-0 text-sm font-bold text-[#466397]">{question.promptHint}</p>
        {audioPrompt ? (
          <div className="mt-3 flex flex-col items-center gap-2">
            <AudioPromptButton prompt={question.prompt} />
            <p className="ba-help m-0 text-xs">可重复播放</p>
          </div>
        ) : (
          <p className="m-0 text-5xl font-bold text-[#2d4664]">{question.prompt}</p>
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {question.options.map((option) => {
          const selected = selectedId === option.id;
          const flashing = hintVisible && !selected && option.id === question.answerOptionId;
          const className = selected
            ? "ba-button ba-button--flat ba-button--toggle border-2 border-solid border-[#72daff] text-[#2d4664]"
            : flashing
              ? "ba-button ba-button--flat ba-button--toggle ba-choice-hint-flash text-[#2d4664]"
              : "ba-button ba-button--flat ba-button--secondary";
          return (
            <button
              key={option.id}
              type="button"
              className={className}
              aria-pressed={selected}
              onClick={() => handleSelect(option.id)}
            >
              <span className="text-3xl font-bold">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
