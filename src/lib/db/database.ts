import Dexie, { type EntityTable } from "dexie";
import type { TraceStroke } from "@/lib/tracing";
import type { PracticeReport } from "@/lib/test/report";
import type { OcrResult, PromptMode, QuestionOption, QuestionType } from "@/lib/test/types";

export interface ItemProgressRecord {
  key: string;
  courseId: string;
  itemId: string;
  practiceCount: number;
  createdAt: number;
  updatedAt: number;
}

interface BaseLearningRecord {
  id?: number;
  createdAt: number;
  title: string;
  courseIds: string[];
  courseId?: string;
  sessionId?: string;
}

export interface PracticeLearningRecord extends BaseLearningRecord {
  type: "practice";
  sessionId: string;
  rowIds: string[];
  courseTitles: string[];
  poolSize: number;
  total: number;
  gradableCount: number;
  answeredCount: number;
  correctCount: number;
  accuracy: number;
  report: PracticeReport;
}

export interface CourseLearningRecord extends BaseLearningRecord {
  type: "course";
  courseId: string;
  progress: 100;
  totalItems: number;
  practicedItems: number;
}

export type LearningRecord = PracticeLearningRecord | CourseLearningRecord;

export interface WrongQuestionRecord {
  key: string;
  questionId: string;
  type: QuestionType;
  subtype?: string;
  sourceItemId: string;
  prompt: string;
  promptHint?: string;
  promptMode?: PromptMode;
  options?: QuestionOption[];
  correctAnswer: string;
  lastUserAnswer: string;
  lastOcr?: OcrResult;
  lastStrokes?: TraceStroke[];
  wrongCount: number;
  firstWrongAt: number;
  lastWrongAt: number;
  lastReportId: string;
}

export const nihongoDb = new Dexie("nihongo") as Dexie & {
  itemProgress: EntityTable<ItemProgressRecord, "key">;
  learningRecords: EntityTable<LearningRecord, "id">;
  wrongQuestions: EntityTable<WrongQuestionRecord, "key">;
};

nihongoDb.version(1).stores({
  itemProgress: "key,courseId,itemId,updatedAt,[courseId+itemId]",
  learningRecords: "++id,type,createdAt,sessionId,courseId,*courseIds,[type+createdAt]",
  wrongQuestions: "key,questionId,type,sourceItemId,lastWrongAt,[type+lastWrongAt]",
});
