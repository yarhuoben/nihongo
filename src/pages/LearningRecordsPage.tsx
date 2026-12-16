import { Link } from "react-router-dom";
import type { LearningRecord } from "@/lib/db/database";
import { useLearningRecords } from "@/lib/db/learning-queries";

type PracticeRecord = Extract<LearningRecord, { type: "practice" }>;

function formatTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function PracticeRecordBody({ record }: { record: PracticeRecord }) {
  return (
    <>
      <p className="m-0 text-sm text-[#4c5866]">
        题库 {record.poolSize} 项 · 共 {record.total} 题 · 答对 {record.correctCount} / {record.gradableCount} 题 · 正确率 {record.accuracy}%
      </p>
      <Link to={`/learning-records/${record.sessionId}`} className="ba-button ba-button--sm ba-button--flat ba-button--secondary self-start">
        查看详情
      </Link>
    </>
  );
}

export default function LearningRecordsPage() {
  const records = useLearningRecords();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8">
      <section className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-2">
          <span className="ba-tag self-start">RECORDS</span>
          <h1 className="ba-title-cn text-3xl text-[#2d4c72]">学习记录</h1>
        </div>
        <p className="text-sm text-[#4c5866]">共 {records.length} 条记录，包含课程完成与练习报告。</p>
      </section>

      {records.length === 0 ? (
        <section className="ba-panel flex flex-col gap-3">
          <h2 className="ba-title-cn text-xl text-[#2d4c72]">暂无学习记录</h2>
          <p className="text-sm text-[#4c5866]">完成课程学习或生成练习报告后，记录会自动出现在这里。</p>
          <Link to="/" className="ba-button ba-button--flat self-start">
            前往课程目录
          </Link>
        </section>
      ) : (
        <div className="flex flex-col gap-3">
          {records.map(record => (
            <article key={record.id ?? record.createdAt} className="flex flex-col gap-3 rounded-[7px] border-2 border-[#dce9f2] bg-white p-4 shadow-[0_2px_8px_#2d4c720d]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="ba-tag">{record.type === "practice" ? "练习" : "课程"}</span>
                <h2 className="ba-title-cn text-xl text-[#2d4c72]">{record.title}</h2>
                <span className="ba-subtle-code ml-auto text-xs font-bold text-[#466397]">{formatTime(record.createdAt)}</span>
              </div>

              {record.type === "practice" ? (
                <PracticeRecordBody record={record} />
              ) : (
                <div className="flex flex-col gap-2">
                  <p className="m-0 text-sm text-[#4c5866]">
                    课程进度 {record.progress}% · 已练习 {record.practicedItems} / {record.totalItems} 个假名
                  </p>
                  <Link to={`/courses/${record.courseId}`} className="ba-button ba-button--sm ba-button--flat ba-button--secondary self-start">
                    查看课程
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
