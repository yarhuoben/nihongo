import { courses } from "@/courses";
import type { Course, CourseCategory } from "@/lib/courses/types";

export const courseCategories: { id: CourseCategory; label: string; description: string }[] = [
  { id: "basic", label: "基础", description: "初学引导与日语基础概览" },
  { id: "kana", label: "五十音", description: "按行分组的假名临摹课程" },
  { id: "word", label: "单词", description: "即将开放的词汇书写课程" },
  { id: "scene", label: "场景", description: "即将开放的情境表达课程" },
  { id: "song", label: "歌曲", description: "即将开放的日语歌曲学习课程" },
];

export function getAllCourses(): Course[] {
  return courses;
}

export function getCoursesByCategory(category: CourseCategory): Course[] {
  return courses.filter((course) => course.category === category);
}

export function getCourseById(courseId: string): Course | undefined {
  return courses.find((course) => course.id === courseId);
}

export function getCourseIds(): string[] {
  return courses.map((course) => course.id);
}
