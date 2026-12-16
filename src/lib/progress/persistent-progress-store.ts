import type { Course } from "@/lib/courses/types";
import { nihongoDb, type ItemProgressRecord } from "@/lib/db/database";
import { recordCourseCompletion } from "@/lib/db/learning-service";
import type { ProgressStore } from "@/lib/progress/types";

interface PendingWrite {
  courseId: string;
  itemId: string;
  createdAt: number;
  updatedAt: number;
}

function keyOf(courseId: string, itemId: string): string {
  return `${courseId}:${itemId}`;
}

export class PersistentProgressStore implements ProgressStore {
  private readonly counts = new Map<string, number>();
  private readonly createdAt = new Map<string, number>();
  private readonly courses = new Map<string, Course>();
  private readonly listeners = new Set<() => void>();
  private readonly pendingWrites = new Map<string, PendingWrite>();
  private readonly preHydrateIncrements = new Map<string, number>();
  private readonly completionAttempted = new Set<string>();
  private writing = false;
  private readonly hydration: Promise<void>;

  constructor() {
    this.hydration = this.hydrate();
  }

  registerCourses(courses: Course[]): void {
    courses.forEach(course => this.courses.set(course.id, course));
    if (this.hydration) {
      void this.hydration.then(() => {
        this.courses.forEach(course => {
          if (this.getCourseProgress(course.id) === 100) void this.tryRecordCompletion(course.id);
        });
      });
    }
  }

  getItemProgress(courseId: string, itemId: string): number {
    return this.counts.get(keyOf(courseId, itemId)) ?? 0;
  }

  markPracticed(courseId: string, itemId: string): void {
    const key = keyOf(courseId, itemId);
    const before = this.getCourseProgress(courseId);
    const now = Date.now();
    const next = this.getItemProgress(courseId, itemId) + 1;

    this.counts.set(key, next);
    if (!this.createdAt.has(key)) this.createdAt.set(key, now);
    this.preHydrateIncrements.set(key, (this.preHydrateIncrements.get(key) ?? 0) + 1);
    this.pendingWrites.set(key, {
      courseId,
      itemId,
      createdAt: this.createdAt.get(key) ?? now,
      updatedAt: now,
    });
    void this.flushPendingWrites();

    const after = this.getCourseProgress(courseId);
    if (before < 100 && after >= 100) void this.tryRecordCompletion(courseId);

    this.listeners.forEach(listener => listener());
  }

  getCourseProgress(courseId: string): number {
    const total = this.courses.get(courseId)?.items.length ?? 0;
    if (total === 0) return 0;
    const prefix = `${courseId}:`;
    let practiced = 0;
    this.counts.forEach((count, key) => {
      if (key.startsWith(prefix) && count > 0) practiced += 1;
    });
    return Math.round((practiced / total) * 100);
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private async hydrate(): Promise<void> {
    try {
      const records = await nihongoDb.itemProgress.toArray();
      records.forEach(record => {
        const preHydrateIncrement = this.preHydrateIncrements.get(record.key) ?? 0;
        this.counts.set(record.key, record.practiceCount + preHydrateIncrement);
        this.createdAt.set(record.key, Math.min(this.createdAt.get(record.key) ?? record.createdAt, record.createdAt));
      });
      this.preHydrateIncrements.clear();
    } catch (error) {
      console.error("学习进度加载失败", error);
    }
    this.listeners.forEach(listener => listener());
  }

  private async flushPendingWrites(): Promise<void> {
    if (this.writing) return;
    this.writing = true;
    try {
      await this.hydration;
      while (this.pendingWrites.size > 0) {
        const batch: ItemProgressRecord[] = Array.from(this.pendingWrites.entries()).map(([key, pending]) => ({
          key,
          courseId: pending.courseId,
          itemId: pending.itemId,
          practiceCount: this.counts.get(key) ?? 0,
          createdAt: this.createdAt.get(key) ?? pending.createdAt,
          updatedAt: pending.updatedAt,
        }));
        this.pendingWrites.clear();
        await nihongoDb.itemProgress.bulkPut(batch);
      }
    } catch (error) {
      console.error("学习进度保存失败", error);
    } finally {
      this.writing = false;
    }
  }

  private async tryRecordCompletion(courseId: string): Promise<void> {
    if (this.completionAttempted.has(courseId)) return;
    const course = this.courses.get(courseId);
    if (!course) return;
    this.completionAttempted.add(courseId);
    await recordCourseCompletion({
      courseId,
      title: course.title,
      totalItems: course.items.length,
      practicedItems: course.items.filter(item => this.getItemProgress(courseId, item.id) > 0).length,
    });
  }
}
