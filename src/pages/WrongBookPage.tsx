import { Link } from "react-router-dom";
import type { QuestionType } from "@/lib/test/types";
import { useWrongQuestions } from "@/lib/db/learning-queries";
import AudioPromptButton from "@/components/test/AudioPromptButton";
import WritingPreview from "@/components/test/WritingPreview";

const typeLabels: Record<QuestionType, string> = {
  choice: "选择题",
  fill: "填空题",
  writing: "书写题",
};

function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function WrongBookPage() {
  const questions = useWrongQuestions();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8">
      <section className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-2">
          <span className="ba-tag self-start">MISTAKES</span>
          <h1 className="ba-title-cn text-3xl text-[#2d4c72]">错题本</h1>
        </div>
        <p className="text-sm text-[#4c5866]">共记录 {questions.length} 道错题，重复答错会累计次数。</p>
      </section>

      {questions.length === 0 ? (
        <section className="ba-panel flex flex-col gap-3">
          <h2 className="ba-title-cn text-xl text-[#2d4c72]">暂无错题</h2>
          <p className="text-sm text-[#4c5866]">完成练习后，答错的题目会自动记录到这里。</p>
          <Link to="/kana" className="ba-button ba-button--flat self-start">前往五十音图</Link>
        </section>
      ) : (
        <div className="flex flex-col gap-3">
          {questions.map((question) => {
            const correctOption = question.options?.find(option => option.label === question.correctAnswer);
            const userOption = question.options?.find(option => option.label === question.lastUserAnswer);
            return (
              <article key={question.key} className="flex flex-col gap-3 rounded-[7px] border-2 border-[#c94c4c]/40 bg-white p-4 shadow-[0_2px_8px_#2d4c720d]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="ba-tag">{typeLabels[question.type]}</span>
                  <span className="ba-tag ba-subtle-code">错误 {question.wrongCount} 次</span>
                  <span className="ba-subtle-code ml-auto text-xs font-bold text-[#466397]">
                    最近错误：{formatTime(question.lastWrongAt)}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="ba-subtle-code text-xs font-bold text-[#466397]">题目</span>
                  {question.promptHint ? <p className="m-0 text-sm font-bold text-[#466397]">{question.promptHint}</p> : null}
                  {question.promptMode === "audio" ? (
                    <div className="mt-2">
                      <AudioPromptButton prompt={question.prompt} size="sm" />
                    </div>
                  ) : (
                    <p className="m-0 break-all text-3xl font-bold text-[#2d4664]">{question.prompt}</p>
                  )}
                </div>

                {question.options?.length ? (
                  <div className="flex flex-col gap-2">
                    <span className="ba-subtle-code text-xs font-bold text-[#466397]">选项</span>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {question.options.map((option) => {
                        const isCorrect = option.id === correctOption?.id;
                        const isUserAnswer = option.id === userOption?.id;
                        const optionClass = isCorrect
                          ? "border-[#2d7d55] bg-[#f0fbf4] text-[#2d7d55]"
                          : isUserAnswer
                            ? "border-[#c94c4c] bg-[#fdf1f1] text-[#913333]"
                            : "border-[#dce9f2] text-[#4c5866]";
                        return (
                          <div key={option.id} className={`flex items-center justify-between gap-2 rounded-[6px] border border-solid px-3 py-2 ${optionClass}`}>
                            <span className="text-2xl font-bold">{option.label}</span>
                            <span className="ba-subtle-code text-xs font-bold">
                              {isCorrect ? "正确答案" : isUserAnswer ? "你的答案" : ""}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {question.type === "writing" ? (
                  <div className="flex flex-wrap items-start gap-4 rounded-[6px] bg-[#f3f8fc] p-3">
                    <WritingPreview char={question.correctAnswer} strokes={question.lastStrokes} />
                    <div className="flex min-w-40 flex-1 flex-col gap-2 text-sm text-[#4c5866]">
                      <p className="m-0 font-bold text-[#2d4664]">底稿与笔迹回顾</p>
                      <p className="m-0">正确答案：{question.correctAnswer}</p>
                      <p className="m-0">最近作答：{question.lastUserAnswer}</p>
                      {question.lastOcr ? (
                        <p className="m-0">
                          OCR：{question.lastOcr.recognizedChar} · {Math.round(question.lastOcr.confidence * 100)}%
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : (
                  <dl className="grid gap-2 text-sm text-[#4c5866] sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                      <dt className="font-bold text-[#466397]">你的答案</dt>
                      <dd className="m-0 font-bold text-[#913333]">{question.lastUserAnswer}</dd>
                    </div>
                    <div className="flex flex-col gap-1">
                      <dt className="font-bold text-[#466397]">正确答案</dt>
                      <dd className="m-0 font-bold text-[#2d7d55]">{question.correctAnswer}</dd>
                    </div>
                  </dl>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
