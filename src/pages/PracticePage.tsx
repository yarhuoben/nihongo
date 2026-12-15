import TestRunner from "@/components/test/TestRunner";
import { getAllCourses } from "@/lib/courses/registry";

export default function PracticePage() {
  const courses = getAllCourses();

  return <TestRunner courses={courses} />;
}
