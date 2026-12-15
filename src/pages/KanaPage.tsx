import KanaCharts from "@/components/KanaCharts";
import { getAllCourses } from "@/lib/courses/registry";

export default function KanaPage() {
  const courses = getAllCourses();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-8">
      <KanaCharts courses={courses} />
    </div>
  );
}
