import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Course } from "@/lib/courses/types";

interface CourseCardProps {
  course: Course;
  index: number;
  progress: number;
}

export default function CourseCard({ course, index, progress }: CourseCardProps) {
  const sample = course.items[0];
  const summary = course.kind === "song" && course.song
    ? `歌曲学习 · ${course.song.lyrics.length} 句歌词`
    : sample
      ? `共 ${course.items.length} 字 · 例：${sample.char} ${sample.romaji}`
      : "视频课程";
  return (
    <Link to={`/courses/${course.id}`} className="ba-card group min-h-42 flex-col items-start gap-2 mx-0!">
      <div className="flex w-full items-start gap-3">
        <span className="ba-card__number ba-subtle-code">{String(index + 1).padStart(2, "0")}</span>
        <div className="ba-card__content">
          <span className="ba-tag">{course.badge}</span>
          <h3 className="ba-title-cn mt-2 text-xl text-[#2d4664]">{course.title}</h3>
          <p className="mt-1 text-sm text-[#4c5866]">{course.description}</p>
        </div>
      </div>
      <div className="flex w-full items-center justify-between gap-2">
        <span className="ba-subtle-code text-xs font-bold text-[#466397]">{summary}</span>
        {progress > 0 ? (
          <div
            className="ba-progress-ring ml-auto mr-6 shrink-0"
            style={{ "--ba-progress": progress } as CSSProperties}
            role="img"
            aria-label={`${course.title}学习进度 ${progress}%`}
            title={`${course.title}学习进度 ${progress}%`}
          >
            <span className="ba-progress-ring__label">{progress}%</span>
          </div>
        ) : (
          <span className="ba-button ba-button--sm ba-button--accent ba-button--flat mr-6 shrink-0">开始学习</span>
        )}
      </div>
    </Link>
  );
}
