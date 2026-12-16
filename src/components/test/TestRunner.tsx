import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import type { Course } from "@/lib/courses/types";
import { buildQuestions, createSeededRandom } from "@/lib/test/generate-questions";
import { warmupOcr } from "@/lib/test/ocr";
import type { QuestionType } from "@/lib/test/types";
import TypeFilter from "@/components/test/TypeFilter";
import TestSession from "@/components/TestSession";

const allTypes: QuestionType[] = ["choice", "fill", "writing"];

export default function TestRunner({ courses }: { courses: Course[] }) {
  const [searchParams] = useSearchParams();
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>(allTypes);
  const [appliedTypes, setAppliedTypes] = useState<QuestionType[]>(allTypes);
  const [selectedAudioMode, setSelectedAudioMode] = useState(true);
  const [appliedAudioMode, setAppliedAudioMode] = useState(true);
  const [generation, setGeneration] = useState(0);

  const rowIds = useMemo(
    () => (searchParams.get("rows") ?? "").split(",").map((value) => value.trim()).filter(Boolean),
    [searchParams],
  );

  const quiz = useMemo(() => {
    const seed = `${rowIds.join(",")}|${appliedTypes.join(",")}|${appliedAudioMode ? "audio" : "text"}|${generation}`;
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i += 1) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return buildQuestions({
      courses,
      rowIds,
      enabledTypes: appliedTypes,
      audioMode: appliedAudioMode,
      rng: createSeededRandom(hash >>> 0),
    });
  }, [courses, rowIds, appliedTypes, appliedAudioMode, generation]);

  const hasWritingQuestion = quiz.questions.some((question) => question.type === "writing");

  useEffect(() => {
    if (hasWritingQuestion) void warmupOcr();
  }, [hasWritingQuestion]);

  const toggleType = (type: QuestionType) => {
    setSelectedTypes((current) => {
      if (current.includes(type)) {
        return current.length === 1 ? current : current.filter((value) => value !== type);
      }
      return [...current, type];
    });
  };

  const regenerate = () => {
    setAppliedTypes([...selectedTypes]);
    setAppliedAudioMode(selectedAudioMode);
    setGeneration((value) => value + 1);
  };

  if (quiz.poolSize === 0) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8">
        <section className="ba-panel flex flex-col gap-3">
          <span className="ba-tag self-start">PRACTICE</span>
          <h1 className="ba-title-cn text-3xl text-[#2d4c72]">假名练习</h1>
          <p className="text-sm text-[#4c5866]">未找到有效的题库。请从五十音图勾选课程后再开始练习。</p>
          <Link to="/kana" className="ba-button ba-button--flat self-start">前往五十音图</Link>
        </section>
      </div>
    );
  }

  if (quiz.questions.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8">
        <section className="ba-panel flex flex-col gap-3">
          <span className="ba-tag self-start">PRACTICE</span>
          <h1 className="ba-title-cn text-3xl text-[#2d4c72]">假名练习</h1>
          <p className="text-sm text-[#4c5866]">题库已就绪，但当前没有可用的题目。请检查题型设置。</p>
        </section>
        <TypeFilter
          enabledTypes={selectedTypes}
          audioMode={selectedAudioMode}
          onToggleType={toggleType}
          onToggleAudioMode={() => setSelectedAudioMode((value) => !value)}
          onRegenerate={regenerate}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8">
      <section className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-2">
          <span className="ba-tag self-start">PRACTICE</span>
          <h1 className="ba-title-cn text-3xl text-[#2d4c72]">假名练习</h1>
        </div>
        <p className="text-sm text-[#4c5866]">题库 {quiz.poolSize} 项 · 本次 {quiz.questionCount} 题 · 来源：{quiz.courseTitles.join("、")}</p>
        <Link to="/kana" className="ba-button ba-button--sm ba-button--flat ba-button--secondary ml-auto">返回五十音图</Link>
      </section>

      <TypeFilter
        enabledTypes={selectedTypes}
        audioMode={selectedAudioMode}
        onToggleType={toggleType}
        onToggleAudioMode={() => setSelectedAudioMode((value) => !value)}
        onRegenerate={regenerate}
      />
      <TestSession key={`${generation}-${quiz.questions.map((item) => item.id).join(",")}`} quiz={quiz} onRegenerate={regenerate} />
    </div>
  );
}
