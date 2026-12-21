import { useParams } from "react-router-dom";
import { isSongCourse } from "@/lib/courses/types";
import CourseWorkbench from "@/components/CourseWorkbench";
import SongWorkbench from "@/components/song/SongWorkbench";
import { getCourseById } from "@/lib/courses/registry";
import NotFoundPage from "@/pages/NotFoundPage";

export default function CoursePage() {
  const { courseId } = useParams();
  const course = courseId ? getCourseById(courseId) : undefined;

  if (!course) return <NotFoundPage />;
  if (isSongCourse(course)) return <SongWorkbench course={course} />;
  if (course.kind === "tracing") return <CourseWorkbench course={course} />;
  return <NotFoundPage />;
}
