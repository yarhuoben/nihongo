import { useState } from "react";
import { isRomajiCorrect } from "@/lib/test/answers";
import type { FillQuestion as FillQuestionType } from "@/lib/test/types";

interface FillQuestionProps {
  question: FillQuestionType;
  hintVisible: boolean;
  onAnswered: (answer: { value: string; correct: boolean }) => void;
}

export default function FillQuestion({ question, hintVisible, onAnswered }: FillQuestionProps) {
  const [value, setValue] = useState("");

  const handleChange = (next: string) => {
    setValue(next);
    onAnswered({ value: next.trim(), correct: isRomajiCorrect(next, question.answer) });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="pb-6 text-center">
        <p className="ba-subtle-code m-0 text-sm font-bold text-[#466397]">{question.promptHint}</p>
        <p className="relative m-0 inline-block text-5xl font-bold leading-tight text-[#2d4664]">
          {question.prompt}
          {hintVisible ? <span className="ba-subtle-code absolute -bottom-2 left-full ml-1 whitespace-nowrap text-xl font-semibold leading-none text-[#168dc3]">{question.answer}</span> : null}
        </p>
      </div>
      <label className="ba-field mx-auto w-full max-w-md">
        <span>罗马音</span>
        <input
          className="ba-input text-center text-2xl"
          value={value}
          onChange={(event) => handleChange(event.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
      </label>
    </div>
  );
}
