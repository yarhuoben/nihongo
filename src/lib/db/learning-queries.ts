import { useSyncExternalStore } from "react";
import { liveQuery, type Subscription } from "dexie";
import { nihongoDb, type LearningRecord, type WrongQuestionRecord } from "@/lib/db/database";

const EMPTY_RECORDS: LearningRecord[] = [];
const EMPTY_WRONG_QUESTIONS: WrongQuestionRecord[] = [];

let recordsSnapshot: LearningRecord[] = EMPTY_RECORDS;
let wrongQuestionsSnapshot: WrongQuestionRecord[] = EMPTY_WRONG_QUESTIONS;
let recordsSubscription: Subscription | null = null;
let wrongQuestionsSubscription: Subscription | null = null;
const recordsListeners = new Set<() => void>();
const wrongQuestionsListeners = new Set<() => void>();

function subscribeRecords(listener: () => void): () => void {
  recordsListeners.add(listener);
  if (!recordsSubscription) {
    recordsSubscription = liveQuery(() =>
      nihongoDb.learningRecords.orderBy("createdAt").reverse().toArray(),
    ).subscribe({
      next: (records) => {
        recordsSnapshot = records;
        recordsListeners.forEach(notify => notify());
      },
      error: (error: unknown) => {
        console.error("学习记录读取失败", error);
      },
    });
  }
  return () => {
    recordsListeners.delete(listener);
    if (recordsListeners.size === 0) {
      recordsSubscription?.unsubscribe();
      recordsSubscription = null;
    }
  };
}

function subscribeWrongQuestions(listener: () => void): () => void {
  wrongQuestionsListeners.add(listener);
  if (!wrongQuestionsSubscription) {
    wrongQuestionsSubscription = liveQuery(() =>
      nihongoDb.wrongQuestions.orderBy("lastWrongAt").reverse().toArray(),
    ).subscribe({
      next: (questions) => {
        wrongQuestionsSnapshot = questions;
        wrongQuestionsListeners.forEach(notify => notify());
      },
      error: (error: unknown) => {
        console.error("错题本读取失败", error);
      },
    });
  }
  return () => {
    wrongQuestionsListeners.delete(listener);
    if (wrongQuestionsListeners.size === 0) {
      wrongQuestionsSubscription?.unsubscribe();
      wrongQuestionsSubscription = null;
    }
  };
}

function getRecordsSnapshot(): LearningRecord[] {
  return recordsSnapshot;
}

function getWrongQuestionsSnapshot(): WrongQuestionRecord[] {
  return wrongQuestionsSnapshot;
}

export function useLearningRecords(): LearningRecord[] {
  return useSyncExternalStore(subscribeRecords, getRecordsSnapshot, () => EMPTY_RECORDS);
}

export function useWrongQuestions(): WrongQuestionRecord[] {
  return useSyncExternalStore(subscribeWrongQuestions, getWrongQuestionsSnapshot, () => EMPTY_WRONG_QUESTIONS);
}
