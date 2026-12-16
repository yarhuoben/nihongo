import type { Course, CourseItem } from "@/lib/courses/types";
import type {
  ChoiceQuestion,
  FillQuestion,
  KanaType,
  Question,
  QuestionOption,
  QuestionType,
  QuizBuildResult,
  WritingQuestion,
} from "@/lib/test/types";

type PoolItem = CourseItem & { type: KanaType };

interface BuildInput {
  courses: Course[];
  rowIds: string[];
  enabledTypes: QuestionType[];
  audioMode: boolean;
  rng?: () => number;
}

const OPTION_COUNT = 4;
const AUDIO_ALIAS_GROUPS: readonly (readonly string[])[] = [
  ["o", "wo"],
  ["ja", "dya"],
  ["ju", "dyu"],
  ["jo", "dyo"],
];

function audioAliasKey(romaji: string): string | null {
  const index = AUDIO_ALIAS_GROUPS.findIndex(group => group.includes(romaji));
  return index === -1 ? null : String(index);
}

function audioAliasRomaji(romaji: string): string[] {
  const group = AUDIO_ALIAS_GROUPS.find(items => items.includes(romaji));
  return group ? group.filter(item => item !== romaji) : [];
}

export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function optionOf(item: PoolItem): QuestionOption {
  return { id: item.id, label: item.char, itemId: item.id };
}

function opposite(type: KanaType): KanaType {
  return type === "hira" ? "kata" : "hira";
}

function findCounterpart(item: PoolItem, pool: readonly PoolItem[]): PoolItem | undefined {
  return pool.find((candidate) => candidate.romaji === item.romaji && candidate.type === opposite(item.type));
}

function buildOptions(
  answer: PoolItem,
  pool: readonly PoolItem[],
  rng: () => number,
  excludeRomaji: boolean,
  audioMode = false,
): QuestionOption[] {
  const answerAudioAlias = audioMode ? audioAliasKey(answer.romaji) : null;
  const candidates = shuffle(
    pool.filter((candidate) => {
      if (candidate.id === answer.id) return false;
      if (candidate.char === answer.char) return false;
      if (excludeRomaji && candidate.romaji === answer.romaji) return false;
      if (answerAudioAlias !== null && audioAliasKey(candidate.romaji) === answerAudioAlias) return false;
      return true;
    }),
    rng,
  );
  const unique: PoolItem[] = [];
  candidates.forEach((candidate) => {
    if (!unique.some((item) => item.char === candidate.char)) unique.push(candidate);
  });
  return shuffle([answer, ...unique.slice(0, OPTION_COUNT - 1)], rng).map(optionOf);
}

function choiceCandidates(item: PoolItem, pool: readonly PoolItem[], rng: () => number, audioMode: boolean): ChoiceQuestion[] {
  const questions: ChoiceQuestion[] = [];
  const counterpart = findCounterpart(item, pool);

  if (counterpart) {
    questions.push({
      id: `choice-kana-${item.id}`,
      type: "choice",
      subtype: "kana-pair",
      sourceItemId: item.id,
      prompt: item.char,
      promptHint: `请选择对应的${counterpart.type === "hira" ? "平假名" : "片假名"}`,
      options: buildOptions(counterpart, pool.filter((candidate) => candidate.type === counterpart.type), rng, false),
      answerOptionId: counterpart.id,
    });
  }

  questions.push({
    id: `choice-romaji-${item.id}`,
    type: "choice",
    subtype: "romaji-kana",
    sourceItemId: item.id,
    prompt: item.romaji,
    promptHint: audioMode ? "请听读音选择对应的假名" : "请选择对应的假名",
    promptMode: audioMode ? "audio" : "text",
    options: buildOptions(item, pool, rng, true, audioMode),
    answerOptionId: item.id,
  });

  return questions;
}

function fillCandidate(item: PoolItem): FillQuestion {
  return {
    id: `fill-${item.id}`,
    type: "fill",
    sourceItemId: item.id,
    prompt: item.char,
    promptHint: `请填写 ${item.char} 的罗马音`,
    answer: item.romaji,
  };
}

function writingCandidates(item: PoolItem, pool: readonly PoolItem[], audioMode: boolean): WritingQuestion[] {
  const questions: WritingQuestion[] = [];
  const counterpart = findCounterpart(item, pool);
  const acceptedChars = [item.char];
  if (audioMode) {
    audioAliasRomaji(item.romaji).forEach((romaji) => {
      const aliasItem = pool.find(candidate => candidate.romaji === romaji && candidate.type === item.type);
      if (aliasItem && !acceptedChars.includes(aliasItem.char)) acceptedChars.push(aliasItem.char);
    });
  }

  if (counterpart) {
    questions.push({
      id: `writing-kana-${item.id}`,
      type: "writing",
      subtype: "kana-pair",
      sourceItemId: item.id,
      prompt: item.char,
      promptHint: `请书写对应的${counterpart.type === "hira" ? "平假名" : "片假名"}`,
      targetChar: counterpart.char,
      targetType: counterpart.type,
      acceptedChars: [counterpart.char],
    });
  }

  questions.push({
    id: `writing-romaji-${item.id}`,
    type: "writing",
    subtype: "romaji-target",
    sourceItemId: item.id,
    prompt: item.romaji,
    promptHint: audioMode
      ? `请听读音，用${item.type === "hira" ? "平假名" : "片假名"}书写`
      : `请用${item.type === "hira" ? "平假名" : "片假名"}书写`,
    promptMode: audioMode ? "audio" : "text",
    targetChar: item.char,
    targetType: item.type,
    acceptedChars,
  });

  return questions;
}

function questionCount(poolSize: number): number {
  if (poolSize === 0) return 0;
  return Math.min(poolSize, Math.max(10, Math.min(30, Math.ceil(poolSize * 0.5))));
}

export function buildQuestions(input: BuildInput): QuizBuildResult {
  const rng = input.rng ?? Math.random;
  const validIds = new Set(input.rowIds);
  const selectedCourses = input.courses.filter((course) => course.practice?.enabled && validIds.has(course.id));
  const pool = selectedCourses.flatMap((course) =>
    course.items.filter((item): item is PoolItem => item.type === "hira" || item.type === "kata"),
  );
  const enabled = new Set(input.enabledTypes);
  const candidates: Question[] = [];

  pool.forEach((item) => {
    if (enabled.has("choice")) candidates.push(...choiceCandidates(item, pool, rng, input.audioMode));
    if (enabled.has("fill")) candidates.push(fillCandidate(item));
    if (enabled.has("writing")) candidates.push(...writingCandidates(item, pool, input.audioMode));
  });

  const count = Math.min(questionCount(pool.length), candidates.length);
  const questions = shuffle(candidates, rng).slice(0, count);

  return {
    questions,
    poolSize: pool.length,
    questionCount: questions.length,
    rowIds: selectedCourses.map((course) => course.id),
    courseTitles: selectedCourses.map((course) => course.title),
  };
}
