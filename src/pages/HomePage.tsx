import CourseCatalog from "@/components/CourseCatalog";
import { getAllCourses } from "@/lib/courses/registry";

export default function HomePage() {
  const courses = getAllCourses();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-8">
      <section className="ba-panel flex flex-col gap-3">
        <span className="ba-tag self-start">COURSE CATALOG</span>
        <h1 className="ba-title-cn text-3xl leading-tight text-[#2d4c72] sm:text-4xl">课程目录</h1>
        <p className="max-w-2xl text-sm leading-7 text-[#4c5866] sm:text-base">从あ行开始，一行一课地练习平假名与片假名书写。所有课程由配置文件驱动，后续会按同样的结构加入单词与场景课程。</p>
        <div className="flex flex-wrap gap-2 pt-1">
          <span className="ba-tag ba-subtle-code">假名 {courses.filter(course => course.category === "kana").length} 课</span>
          <span className="ba-tag ba-subtle-code">字帖临摹</span>
          <span className="ba-tag ba-subtle-code">鼠标 / 触屏</span>
        </div>
      </section>
      <CourseCatalog courses={courses} />
    </div>
  );
}
