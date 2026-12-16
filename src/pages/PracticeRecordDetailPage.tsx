import { Link, useParams } from "react-router-dom";
import type { LearningRecord } from "@/lib/db/database";
import { useLearningRecords } from "@/lib/db/learning-queries";
import AudioPromptButton from "@/components/test/AudioPromptButton";
import WritingPreview from "@/components/test/WritingPreview";

type PracticeRecord = Extract<LearningRecord, { type: "practice" }>;

const recordStatusLabel = {
  correct: "正确",
  wrong: "错误",
  completed: "待 OCR",
  failed: "识别失败",
  unanswered: "未作答",
} as const;

function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function PracticeRecordDetailPage() {
  const { sessionId } = useParams();
  const records = useLearningRecords();
  const record = records.find(
    item => item.type === "practice" && item.sessionId === sessionId,
  ) as PracticeRecord | undefined;

  if (!record) {
    return (
      <div className="mx-auto flex w-full max-w-6xl px-4 py-8 sm:px-8">
        <section className="ba-panel flex flex-col gap-3">
          <span className="ba-tag self-start">DETAIL</span>
          <h1 className="ba-title-cn text-3xl text-[#2d4c72]">未找到练习记录</h1>
          <p className="text-sm text-[#4c5866]">这条记录可能已被清除，或链接地址不正确。</p>
          <Link to="/learning-records" className="ba-button ba-button--flat self-start">返回学习记录</Link>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8">
      <section className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-2">
          <span className="ba-tag self-start">DETAIL</span>
          <h1 className="ba-title-cn text-3xl text-[#2d4c72]">练习详情</h1>
        </div>
        <p className="text-sm text-[#4c5866]">{formatTime(record.createdAt)}</p>
        <Link to="/learning-records" className="ba-button ba-button--sm ba-button--flat ba-button--secondary ml-auto">
          返回学习记录
        </Link>
      </section>

      <section className="ba-panel flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="ba-tag">{record.title}</span>
          <span className="ba-tag ba-subtle-code">题库 {record.poolSize} 项</span>
          <span className="ba-subtle-code ml-auto text-sm font-bold text-[#466397]">
            答对 {record.correctCount} / {record.gradableCount} · 正确率 {record.accuracy}%
          </span>
        </div>
        {record.courseTitles.length > 0 ? (
          <p className="m-0 text-sm text-[#466397]">来源：{record.courseTitles.join("、")}</p>
        ) : null}
      </section>

      <div className="flex flex-col gap-3">
        {record.report.rows.map((row) => {
          const wrongChoiceOrFill = row.status === "wrong" && row.type !== "writing";
          const correctOption = row.options?.find(option => option.label === row.correctAnswer);
          const userOption = row.options?.find(option => option.label === row.userAnswer);
          return (
            <article
              key={row.id}
              className={`flex flex-col gap-3 rounded-[7px] border-2 bg-white p-4 shadow-[0_2px_8px_#2d4c720d] ${
                row.status === "correct"
                  ? "border-[#2d7d55]/40"
                  : row.status === "wrong"
                    ? "border-[#c94c4c]/40"
                    : "border-[#dce9f2]"
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="ba-tag ba-subtle-code">第 {row.number} 题</span>
                <span className="ba-tag">{row.typeLabel}</span>
                <span className={`text-sm font-bold ${row.status === "wrong" || row.status === "failed" ? "text-[#913333]" : "text-[#168dc3]"}`}>
                  {recordStatusLabel[row.status]}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="ba-subtle-code text-xs font-bold text-[#466397]">题目</span>
                {row.promptHint ? <p className="m-0 text-sm font-bold text-[#466397]">{row.promptHint}</p> : null}
                {row.promptMode === "audio" ? (
                  <div className="mt-2">
                    <AudioPromptButton prompt={row.prompt} size="sm" />
                  </div>
                ) : (
                  <p className="m-0 break-all text-3xl font-bold text-[#2d4664]">{row.prompt}</p>
                )}
              </div>

              {row.options?.length ? (
                <div className="flex flex-col gap-2">
                  <span className="ba-subtle-code text-xs font-bold text-[#466397]">选项</span>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {row.options.map((option) => {
                      const isCorrect = option.id === correctOption?.id;
                      const isUserAnswer = option.id === userOption?.id;
                      const optionClass = wrongChoiceOrFill && isCorrect
                        ? "border-[#2d7d55] bg-[#f0fbf4] text-[#2d7d55]"
                        : isUserAnswer
                          ? "border-[#72daff] bg-[#eaf8ff] text-[#2d4664]"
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

              {row.type === "writing" ? (
                <div className="flex flex-wrap items-start gap-4 rounded-[6px] bg-[#f3f8fc] p-3">
                  <WritingPreview char={row.correctAnswer} strokes={row.strokes} />
                  <div className="flex min-w-40 flex-1 flex-col gap-2 text-sm text-[#4c5866]">
                    <p className="m-0 font-bold text-[#2d4664]">底稿与笔迹回顾</p>
                    <p className="m-0">目标假名：{row.correctAnswer}</p>
                    <p className="m-0">OCR：{row.ocr ? `${row.ocr.recognizedChar} · ${Math.round(row.ocr.confidence * 100)}%` : "—"}</p>
                    <p className="m-0">你的作答：{row.userAnswer}</p>
                  </div>
                </div>
              ) : row.type === "choice" ? null : (
                <dl className="grid gap-2 text-sm text-[#4c5866] sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <dt className="font-bold text-[#466397]">你的答案</dt>
                    <dd className="m-0 break-all text-base font-bold text-[#2d4664]">{row.userAnswer}</dd>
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
    </div>
  );
}
