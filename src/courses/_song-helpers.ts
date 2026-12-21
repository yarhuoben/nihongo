import type { Course, SongConfig, SongCourse } from "@/lib/courses/types";

type SongCourseConfig = Pick<Course, "id" | "title" | "description" | "badge"> & {
  category?: Course["category"];
  video?: Course["video"];
};

export function defineSongCourse(config: SongCourseConfig, song: SongConfig): SongCourse {
  return {
    ...config,
    category: config.category ?? "song",
    kind: "song",
    items: [],
    song,
  };
}
