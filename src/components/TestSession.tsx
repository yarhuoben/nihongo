import { useCallback, useEffect, useRef, useState } from "react";
import type { QuestionAnswer, QuizBuildResult } from "@/lib/test/types";
import { buildReport } from "@/lib/test/report";
import { createSessionId, savePracticeReport } from "@/lib/db/learning-service";
import ChoiceQuestion from "@/components/test/ChoiceQuestion";
import FillQuestion from "@/components/test/FillQuestion";
import WritingQuestion, { type WritingQuestionHandle } from "@/components/test/WritingQuestion";
import TestActions from "@/components/test/TestActions";
import WritingPreview from "@/components/test/WritingPreview";
import AudioPromptButton from "@/components/test/AudioPromptButton";

interface TestSessionProps {
  quiz: QuizBuildResult;
  onRegenerate: () => void;
}

const statusLabel = {
  correct: "正确",
  wrong: "错误",
  completed: "已完成，待 OCR 评分",
  failed: "识别失败",
  unanswered: "未作答",
} as const;

export default function TestSession({ quiz, onRegenerate }: TestSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuestionAnswer>>({});
  const [hintVisible, setHintVisible] = useState(false);
  const [finished, setFinished] = useState(false);
  const [busy, setBusy] = useState(false);
  const writingRef = useRef<WritingQuestionHandle>(null);
  const hintTimerRef = useRef<number | null>(null);
  const sessionIdRef = useRef<string | null>(null);
  const persistedRef = useRef(false);

  if (sessionIdRef.current === null) sessionIdRef.current = createSessionId();

  const clearHintTimer = useCallback(() => {
    if (hintTimerRef.current === null) return;
    window.clearTimeout(hintTimerRef.current);
    hintTimerRef.current = null;
  }, []);

  useEffect(() => clearHintTimer, [clearHintTimer]);

  useEffect(() => {
    if (!finished || persistedRef.current || !sessionIdRef.current) return;
    persistedRef.current = true;
    void savePracticeReport({
      quiz,
      report: buildReport(quiz.questions, answers),
      sessionId: sessionIdRef.current,
    });
  }, [finished, quiz, answers]);

  const question = quiz.questions[currentIndex];
  const handleAnswered = useCallback(
    (answer: QuestionAnswer) => {
      if (!question) return;
      setAnswers(current => ({ ...current, [question.id]: answer }));
    },
    [question],
  );

  const goNext = async () => {
    if (busy) return;
    clearHintTimer();
    setHintVisible(false);
    if (question?.type === "writing" && answers[question.id]?.value) {
      setBusy(true);
      await writingRef.current?.evaluate();
      setBusy(false);
    }
    if (currentIndex + 1 >= quiz.questions.length) {
      setFinished(true);
      return;
    }
    setCurrentIndex(value => value + 1);
  };

  const canHint = Boolean(question);
  const canNext = question ? Boolean(answers[question.id]?.value) : false;

  const handleHint = () => {
    if (question?.type === "choice") {
      clearHintTimer();
      setHintVisible(true);
      hintTimerRef.current = window.setTimeout(() => {
        setHintVisible(false);
        hintTimerRef.current = null;
      }, 2000);
      return;
    }
    clearHintTimer();
    setHintVisible(value => !value);
  };

  if (finished) {
    const report = buildReport(quiz.questions, answers);
    return (
      <section className="ba-panel flex flex-col gap-5">
        <div className="flex flex-wrap items-end gap-3">
          <h2 className="ba-title-cn text-2xl text-[#2d4c72]">练习报告</h2>
          <p className="text-sm text-[#4c5866]">
            共 {report.total} 题 · 答对 {report.correctCount} / {report.gradableCount} 题 · 正确率 {report.accuracy}%
          </p>
          <button type="button" className="ba-button ba-button--flat ml-auto" onClick={onRegenerate}>
            再练一次
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {report.rows.map(row => {
            const wrongChoiceOrFill = row.status === "wrong" && row.type !== "writing";
            const hasOptionAnswers = row.type === "choice";
            const resultBorder = row.status === "correct" ? "border-[#2d7d55]/40" : row.status === "wrong" ? "border-[#c94c4c]/40" : "border-[#dce9f2]";
            return (
              <article key={row.id} className={`flex flex-col gap-3 rounded-[7px] border-2 bg-white p-4 shadow-[0_2px_8px_#2d4c720d] ${resultBorder}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="ba-tag ba-subtle-code">第 {row.number} 题</span>
                  <span className="ba-tag">{row.typeLabel}</span>
                  <span className={row.status === "wrong" || row.status === "failed" ? "text-sm font-bold text-[#913333]" : "text-sm font-bold text-[#168dc3]"}>{statusLabel[row.status]}</span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="ba-subtle-code text-xs font-bold text-[#466397]">题目</span>
                  {row.promptHint ? <p className="m-0 text-sm font-bold text-[#466397]">{row.promptHint}</p> : null}
                  {row.promptMode === "audio" ? (
                    <div className="mt-2">
                      <AudioPromptButton prompt={row.prompt} size="sm" label={`播放第 ${row.number} 题读音`} />
                    </div>
                  ) : (
                    <p className="m-0 break-all text-3xl font-bold text-[#2d4664]">{row.prompt}</p>
                  )}
                </div>

                {row.options?.length ? (
                  <div className="flex flex-col gap-2">
                    <span className="ba-subtle-code text-xs font-bold text-[#466397]">选项</span>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {row.options.map(option => {
                        const isUserAnswer = option.label === row.userAnswer;
                        const isCorrectAnswer = option.label === row.correctAnswer;
                        const optionClass = wrongChoiceOrFill && isCorrectAnswer ? "border-[#2d7d55] bg-[#f0fbf4] text-[#2d7d55]" : isUserAnswer ? "border-[#72daff] bg-[#eaf8ff] text-[#2d4664]" : "border-[#dce9f2] text-[#4c5866]";
                        return (
                          <div key={option.id} className={`flex items-center justify-between gap-2 rounded-md border border-solid px-3 py-2 ${optionClass}`}>
                            <span className="text-2xl font-bold">{option.label}</span>
                            <span className="ba-subtle-code text-xs font-bold">{isCorrectAnswer ? "正确答案" : isUserAnswer ? "你的答案" : ""}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {row.type === "writing" ? (
                  <div className="flex flex-wrap items-start gap-4 rounded-md bg-[#f3f8fc] p-3">
                    <WritingPreview char={row.correctAnswer} strokes={row.strokes} />
                    <div className="flex min-w-40 flex-1 flex-col gap-2 text-sm text-[#4c5866]">
                      <p className="m-0 font-bold text-[#2d4664]">底稿与笔迹回顾</p>
                      <p className="m-0">目标假名：{row.correctAnswer}</p>
                      <p className="m-0">OCR：{row.ocr ? `${row.ocr.recognizedChar} · ${Math.round(row.ocr.confidence * 100)}%` : "—"}</p>
                      <p className="m-0">你的作答：{row.userAnswer}</p>
                    </div>
                  </div>
                ) : hasOptionAnswers ? null : (
                  <dl className="grid gap-2 text-sm text-[#4c5866] sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                      <dt className="font-bold text-[#466397]">你的答案</dt>
                      <dd className={`m-0 break-all text-base font-bold ${row.status === "wrong" ? "text-[#913333]" : "text-[#2d4664]"}`}>{row.userAnswer}</dd>
                    </div>
                    <div className="flex flex-col gap-1">
                      <dt className="font-bold text-[#466397]">正确答案</dt>
                      <dd className={`m-0 break-all text-base font-bold ${wrongChoiceOrFill ? "text-[#2d7d55]" : "text-[#2d4664]"}`}>{row.correctAnswer}</dd>
                    </div>
                  </dl>
                )}
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section className="ba-panel flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <span className="ba-tag">{question?.type === "choice" ? "选择题" : question?.type === "fill" ? "填空题" : "书写题"}</span>
        <span className="ba-subtle-code text-sm font-bold text-[#466397]">
          第 {currentIndex + 1} / {quiz.questionCount} 题
        </span>
        <progress className="ba-progress min-w-30 flex-1" value={currentIndex + 1} max={quiz.questionCount} aria-label="练习进度" />
      </div>

      {question?.type === "choice" ? <ChoiceQuestion key={question.id} question={question} hintVisible={hintVisible} onAnswered={handleAnswered} /> : null}
      {question?.type === "fill" ? <FillQuestion key={question.id} question={question} hintVisible={hintVisible} onAnswered={handleAnswered} /> : null}
      {question?.type === "writing" ? <WritingQuestion ref={writingRef} key={question.id} question={question} hintVisible={hintVisible} onAnswered={handleAnswered} /> : null}

      <TestActions canHint={canHint} hintVisible={hintVisible} canNext={canNext} busy={busy} hintBusy={question?.type === "choice" && hintVisible} nextLabel={currentIndex + 1 === quiz.questionCount ? "完成练习" : "下一题"} onHint={handleHint} onNext={goNext} />
    </section>
  );
}
