import { useParams } from "react-router-dom";
import CourseWorkbench from "@/components/CourseWorkbench";
import { getCourseById } from "@/lib/courses/registry";
import NotFoundPage from "@/src/pages/NotFoundPage";

export default function CoursePage() {
  const { courseId } = useParams();
  const course = courseId ? getCourseById(courseId) : undefined;

  if (!course || course.kind !== "tracing") return <NotFoundPage />;

  return <CourseWorkbench course={course} />;
}
