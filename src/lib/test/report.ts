import type { TraceStroke } from "@/lib/tracing";
import type { OcrResult, PromptMode, Question, QuestionAnswer, QuestionOption, QuestionType } from "@/lib/test/types";

export interface ReportRow {
  id: string;
  number: number;
  type: QuestionType;
  typeLabel: string;
  prompt: string;
  promptHint?: string;
  promptMode?: PromptMode;
  options?: QuestionOption[];
  userAnswer: string;
  correctAnswer: string;
  status: "correct" | "wrong" | "completed" | "failed" | "unanswered";
  ocr?: OcrResult;
  strokes?: TraceStroke[];
}

export interface PracticeReport {
  total: number;
  gradableCount: number;
  answeredCount: number;
  correctCount: number;
  accuracy: number;
  rows: ReportRow[];
}

const typeLabels: Record<QuestionType, string> = {
  choice: "选择题",
  fill: "填空题",
  writing: "书写题",
};

function correctAnswerOf(question: Question): string {
  if (question.type === "choice") {
    return question.options.find((option) => option.id === question.answerOptionId)?.label ?? "";
  }
  if (question.type === "fill") return question.answer;
  return question.targetChar;
}

function statusOf(question: Question, answer?: QuestionAnswer): ReportRow["status"] {
  if (!answer?.value) return "unanswered";
  if (question.type === "writing") {
    if (answer.ocr?.status === "correct") return "correct";
    if (answer.ocr?.status === "wrong") return "wrong";
    if (answer.ocr?.status === "failed") return "failed";
    return "completed";
  }
  return answer.correct ? "correct" : "wrong";
}

export function buildReport(questions: Question[], answers: Record<string, QuestionAnswer>): PracticeReport {
  const rows = questions.map((question, index) => ({
    id: question.id,
    number: index + 1,
    type: question.type,
    typeLabel: typeLabels[question.type],
    prompt: question.prompt,
    promptHint: question.promptHint,
    promptMode: question.promptMode,
    options: question.type === "choice" ? question.options : undefined,
    userAnswer: answers[question.id]?.value || "—",
    correctAnswer: correctAnswerOf(question),
    status: statusOf(question, answers[question.id]),
    ocr: answers[question.id]?.ocr,
    strokes: answers[question.id]?.strokes,
  }));

  const answered = rows.filter((row) => row.status === "correct" || row.status === "wrong");
  const correctCount = answered.filter((row) => row.status === "correct").length;

  return {
    total: rows.length,
    gradableCount: answered.length,
    answeredCount: answered.length,
    correctCount,
    accuracy: answered.length === 0 ? 0 : Math.round((correctCount / answered.length) * 100),
    rows,
  };
}
