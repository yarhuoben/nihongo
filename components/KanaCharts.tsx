import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import type { Course } from "@/lib/courses/types";

const columns = ["あ段", "い段", "う段", "え段", "お段"] as const;
const rowClass = "grid flex-1 grid-cols-[repeat(5,minmax(0,1fr))] items-center sm:grid-cols-[5rem_repeat(5,minmax(0,1fr))]";

function columnOf(romaji: string): number {
  if (romaji.endsWith("a")) return 0;
  if (romaji.endsWith("i")) return 1;
  if (romaji.endsWith("u")) return 2;
  if (romaji.endsWith("e")) return 3;
  return 4;
}

export default function KanaCharts({ courses }: { courses: Course[] }) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string[]>([]);
  const [showKatakana, setShowKatakana] = useState(false);

  const practiceCourses = useMemo(() => courses.filter(course => course.practice?.enabled), [courses]);

  const toggle = (id: string) => {
    setSelected(current => (current.includes(id) ? current.filter(value => value !== id) : [...current, id]));
  };

  const startTest = () => {
    if (selected.length === 0) return;
    const path = practiceCourses.find(course => selected.includes(course.id))?.practice?.path ?? "/practice";
    navigate(`${path}?rows=${selected.join(",")}`);
  };

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <h2 className="ba-title-cn text-2xl text-[#2d4c72]">五十音图</h2>
        <p className="text-sm text-[#4c5866]">点击整行进入课程，勾选后可开始练习。</p>
        <div className="ml-auto flex items-center gap-2">
          <label className="ba-switch text-sm">
            <span className={showKatakana ? "text-sm text-[#7f97a8]" : "text-sm font-bold text-[#2d4664]"}>平假名</span>
            <input type="checkbox" checked={showKatakana} onChange={event => setShowKatakana(event.target.checked)} />
            <span className={!showKatakana ? "text-sm text-[#7f97a8]" : "text-sm font-bold text-[#2d4664]"}>片假名</span>
          </label>
        </div>
      </div>
      <div className="ba-panel overflow-x-auto">
        <div className="min-w-80">
          <div className="flex border-b-2 border-[#72daff] text-center text-sm text-[#466397]">
            <div className={`${rowClass} py-2`}>
              <span className="hidden font-bold sm:block">行</span>
              {columns.map(column => (
                <span key={column} className="font-bold">
                  {column}
                </span>
              ))}
            </div>
            <div className="flex w-16 items-center justify-center py-2 font-bold">练习</div>
          </div>

          {practiceCourses.map(course => {
            const cells = Array.from({ length: 5 }, () => [] as typeof course.items);
            course.items.forEach(item => cells[columnOf(item.romaji)].push(item));
            const checked = selected.includes(course.id);

            return (
              <div key={course.id} className="flex border-b border-[#dce9f2] last:border-b-0">
                <Link to={`/courses/${course.id}`} className={`${rowClass} text-center transition-colors hover:bg-[#f1fafd]`} aria-label={`进入${course.title}课程`}>
                  <span className="hidden px-2 py-3 font-bold text-[#2d4664] sm:block">{course.title}</span>
                  {cells.map((items, index) => {
                    const current = items.filter(item => (showKatakana ? item.type === "kata" : item.type !== "kata"));
                    const value = current.map(item => item.char).join(" ");
                    const romaji = current.map(item => item.romaji).join(" ");
                    return (
                      <span key={index} className="flex items-center justify-center px-1 py-2">
                        <span className="relative inline-block text-xl font-bold leading-tight text-[#2d4664]">
                          {value}
                          {romaji ? (
                            <span className="ba-subtle-code absolute -bottom-1 left-full ml-0.5 text-[0.8rem] font-semibold leading-none text-[#466397]">
                              {romaji}
                            </span>
                          ) : null}
                        </span>
                      </span>
                    );
                  })}
                </Link>
                <div className="flex w-16 items-center justify-center border-l border-[#e4eef4]">
                  <input type="checkbox" checked={checked} onChange={() => toggle(course.id)} className="h-5 w-5 accent-[#72daff]" aria-label={`勾选${course.title}参与练习`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-center">
        <button type="button" className="ba-button ba-button--lg" disabled={selected.length === 0} onClick={startTest}>
          开始练习{selected.length > 0 ? `（${selected.length} 行）` : ""}
        </button>
      </div>
    </section>
  );
}
