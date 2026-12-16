import {
  nihongoDb,
  type CourseLearningRecord,
  type PracticeLearningRecord,
  type WrongQuestionRecord,
} from "@/lib/db/database";
import type { PracticeReport } from "@/lib/test/report";
import type { QuizBuildResult } from "@/lib/test/types";

export interface SavePracticeReportInput {
  quiz: QuizBuildResult;
  report: PracticeReport;
  sessionId?: string;
  createdAt?: number;
}

export interface RecordCourseCompletionInput {
  courseId: string;
  title: string;
  totalItems: number;
  practicedItems: number;
  createdAt?: number;
}

export function createSessionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export async function savePracticeReport(input: SavePracticeReportInput): Promise<void> {
  const sessionId = input.sessionId ?? createSessionId();
  const createdAt = input.createdAt ?? Date.now();

  try {
    await nihongoDb.transaction("rw", nihongoDb.learningRecords, nihongoDb.wrongQuestions, async () => {
      const existing = await nihongoDb.learningRecords.where("sessionId").equals(sessionId).first();
      if (existing) return;

      const practiceRecord: PracticeLearningRecord = {
        type: "practice",
        createdAt,
        sessionId,
        title: "假名练习",
        courseIds: input.quiz.rowIds,
        rowIds: input.quiz.rowIds,
        courseTitles: input.quiz.courseTitles,
        poolSize: input.quiz.poolSize,
        total: input.report.total,
        gradableCount: input.report.gradableCount,
        answeredCount: input.report.answeredCount,
        correctCount: input.report.correctCount,
        accuracy: input.report.accuracy,
        report: input.report,
      };
      await nihongoDb.learningRecords.add(practiceRecord);

      const questionMap = new Map(input.quiz.questions.map(question => [question.id, question]));

      for (const row of input.report.rows) {
        if (row.status !== "wrong") continue;

        const question = questionMap.get(row.id);
        const subtype = question && "subtype" in question ? String(question.subtype) : undefined;
        const key = row.id;
        const previous = await nihongoDb.wrongQuestions.get(key);

        if (previous) {
          await nihongoDb.wrongQuestions.update(key, {
            wrongCount: previous.wrongCount + 1,
            lastUserAnswer: row.userAnswer,
            lastOcr: row.ocr,
            lastStrokes: row.strokes,
            lastWrongAt: createdAt,
            lastReportId: sessionId,
          });
          continue;
        }

        const record: WrongQuestionRecord = {
          key,
          questionId: row.id,
          type: row.type,
          subtype,
          sourceItemId: question?.sourceItemId ?? "",
          prompt: row.prompt,
          promptHint: row.promptHint,
          promptMode: row.promptMode,
          options: row.options,
          correctAnswer: row.correctAnswer,
          lastUserAnswer: row.userAnswer,
          lastOcr: row.ocr,
          lastStrokes: row.strokes,
          wrongCount: 1,
          firstWrongAt: createdAt,
          lastWrongAt: createdAt,
          lastReportId: sessionId,
        };
        await nihongoDb.wrongQuestions.add(record);
      }
    });
  } catch (error) {
    console.error("练习报告保存失败", error);
  }
}

export async function recordCourseCompletion(input: RecordCourseCompletionInput): Promise<void> {
  const createdAt = input.createdAt ?? Date.now();

  try {
    await nihongoDb.transaction("rw", nihongoDb.learningRecords, async () => {
      const existing = await nihongoDb.learningRecords
        .where("courseId")
        .equals(input.courseId)
        .filter(record => record.type === "course")
        .count();
      if (existing > 0) return;

      const record: CourseLearningRecord = {
        type: "course",
        createdAt,
        title: `完成课程：${input.title}`,
        courseIds: [input.courseId],
        courseId: input.courseId,
        progress: 100,
        totalItems: input.totalItems,
        practicedItems: input.practicedItems,
      };
      await nihongoDb.learningRecords.add(record);
    });
  } catch (error) {
    console.error("课程完成记录保存失败", error);
  }
}
