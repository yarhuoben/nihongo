import type { TraceStroke } from "@/lib/tracing";

export type QuestionType = "choice" | "fill" | "writing";
export type KanaType = "hira" | "kata";
export type PromptMode = "text" | "audio";

export interface QuestionOption {
  id: string;
  label: string;
  itemId: string;
}

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  sourceItemId: string;
  prompt: string;
  promptHint?: string;
  promptMode?: PromptMode;
}

export interface ChoiceQuestion extends BaseQuestion {
  type: "choice";
  subtype: "kana-pair" | "romaji-kana";
  options: QuestionOption[];
  answerOptionId: string;
}

export interface FillQuestion extends BaseQuestion {
  type: "fill";
  answer: string;
}

export interface WritingQuestion extends BaseQuestion {
  type: "writing";
  subtype: "kana-pair" | "romaji-target";
  targetChar: string;
  targetType: KanaType;
  acceptedChars?: string[];
}

export type Question = ChoiceQuestion | FillQuestion | WritingQuestion;

export interface OcrResult {
  recognizedChar: string;
  confidence: number;
  status: "correct" | "wrong" | "failed";
}

export interface QuestionAnswer {
  value: string;
  correct?: boolean;
  ocr?: OcrResult;
  strokes?: TraceStroke[];
}

export interface QuizBuildResult {
  questions: Question[];
  poolSize: number;
  questionCount: number;
  rowIds: string[];
  courseTitles: string[];
}

export interface WritingEvaluationInput {
  question: WritingQuestion;
  strokes: TraceStroke[];
  imageData?: ImageData | null;
}

export interface WritingEvaluation {
  accepted: boolean;
  score?: number;
  feedback?: string;
  ocr?: OcrResult;
}

export interface WritingEvaluator {
  evaluate(input: WritingEvaluationInput): Promise<WritingEvaluation>;
}
