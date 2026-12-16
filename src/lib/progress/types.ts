import type { Course } from "@/lib/courses/types";
import { PersistentProgressStore } from "@/lib/progress/persistent-progress-store";

/** 可替换的进度存储抽象：后续可接 localStorage、API 或数据库，无需改动业务组件。 */
export interface ProgressStore {
  getItemProgress(courseId: string, itemId: string): number;
  markPracticed(courseId: string, itemId: string): void;
  getCourseProgress(courseId: string): number;
  subscribe(listener: () => void): () => void;
}

export class InMemoryProgressStore implements ProgressStore {
  private readonly counts = new Map<string, number>();
  private readonly totals = new Map<string, number>();
  private readonly listeners = new Set<() => void>();

  constructor(courses: Course[]) {
    courses.forEach((course) => this.totals.set(course.id, course.items.length));
  }

  getItemProgress(courseId: string, itemId: string): number {
    return this.counts.get(`${courseId}:${itemId}`) ?? 0;
  }

  markPracticed(courseId: string, itemId: string): void {
    const key = `${courseId}:${itemId}`;
    this.counts.set(key, this.getItemProgress(courseId, itemId) + 1);
    this.listeners.forEach((listener) => listener());
  }

  getCourseProgress(courseId: string): number {
    const total = this.totals.get(courseId) ?? 0;
    if (total === 0) return 0;
    let practiced = 0;
    this.counts.forEach((count, key) => {
      if (key.startsWith(`${courseId}:`) && count > 0) practiced += 1;
    });
    return Math.round((practiced / total) * 100);
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

let sharedStore: PersistentProgressStore | null = null;

export function createProgressStore(courses: Course[]): ProgressStore {
  if (!sharedStore) sharedStore = new PersistentProgressStore();
  sharedStore.registerCourses(courses);
  return sharedStore;
}
