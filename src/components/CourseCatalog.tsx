import type { Course, CourseCategory } from "@/lib/courses/types";
import { courseCategories } from "@/lib/courses/registry";
import CourseCard from "@/components/CourseCard";

interface CourseCatalogProps {
  courses: Course[];
  progressById: ReadonlyMap<string, number>;
}

export default function CourseCatalog({ courses, progressById }: CourseCatalogProps) {
  return (
    <div className="flex flex-col gap-10">
      {courseCategories.map(category => (
        <CourseSection
          key={category.id}
          category={category.id}
          label={category.label}
          description={category.description}
          courses={courses.filter(course => course.category === category.id)}
          progressById={progressById}
        />
      ))}
    </div>
  );
}

interface CourseSectionProps {
  category: CourseCategory;
  label: string;
  description: string;
  courses: Course[];
  progressById: ReadonlyMap<string, number>;
}

function CourseSection({ category, label, description, courses, progressById }: CourseSectionProps) {
  return (
    <section aria-labelledby={`category-${category}`} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <h2 id={`category-${category}`} className="ba-title-cn text-2xl text-[#2d4c72]">
          {label}
        </h2>
        <p className="text-sm text-[#4c5866]">{description}</p>
        <span className="ba-tag ba-subtle-code ml-auto">{courses.length} 门课程</span>
      </div>
      {courses.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              index={index}
              progress={progressById.get(course.id) ?? 0}
            />
          ))}
        </div>
      ) : (
        <p className="ba-content-empty">该分类课程正在设计中，下一批会加入可临摹的示例内容。</p>
      )}
    </section>
  );
}
