import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import type { Course, CourseItem } from "@/lib/courses/types";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { assetPath } from "@/lib/assetPath";

const columns = ["あ段", "い段", "う段", "え段", "お段"] as const;
const rowClass = "grid flex-1 grid-cols-[repeat(5,minmax(0,1fr))] items-center sm:grid-cols-[5rem_repeat(5,minmax(0,1fr))]";

function columnOf(romaji: string): number {
  if (romaji.endsWith("a")) return 0;
  if (romaji.endsWith("i")) return 1;
  if (romaji.endsWith("u")) return 2;
  if (romaji.endsWith("e")) return 3;
  return 4;
}

function findByType(items: CourseItem[], type: CourseItem["type"]): CourseItem | undefined {
  return items.find(item => item.type === type);
}

export default function KanaCharts({ courses }: { courses: Course[] }) {
  const navigate = useNavigate();
  const { play } = useAudioPlayer();
  const [selected, setSelected] = useState<string[]>([]);

  const practiceCourses = useMemo(() => courses.filter(course => course.practice?.enabled), [courses]);

  const toggle = (id: string) => {
    setSelected(current => (current.includes(id) ? current.filter(value => value !== id) : [...current, id]));
  };

  const playPronunciation = (romaji: string) => {
    play(assetPath(`audio/${romaji}.wav`));
  };

  const startPractice = () => {
    if (selected.length === 0) return;
    const path = practiceCourses.find(course => selected.includes(course.id))?.practice?.path ?? "/practice";
    navigate(`${path}?rows=${selected.join(",")}`);
  };

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <h2 className="ba-title-cn text-2xl text-[#2d4c72]">五十音图</h2>
        <p className="text-sm text-[#4c5866]">格内中央为平假名、左下为片假名、右下为罗马音；点击行名进入课程，点击假名播放读音，勾选后可开始练习。</p>
      </div>
      <div className="ba-panel mx-auto w-full max-w-3xl overflow-x-auto">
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
                <div className={rowClass}>
                  <Link
                    to={`/courses/${course.id}`}
                    className="hidden px-2 py-3 font-bold text-[#2d4664] transition-colors hover:bg-[#f1fafd] sm:block"
                    aria-label={`进入${course.title}课程`}
                  >
                    {course.title}
                  </Link>
                  {cells.map((items, index) => {
                    const hira = findByType(items, "hira");
                    const kata = findByType(items, "kata");
                    const romaji = hira?.romaji ?? kata?.romaji ?? "";
                    const label = hira?.char ?? kata?.char ?? "";

                    if (!romaji) {
                      return <span key={index} className="flex h-16 items-center justify-center px-1 py-3" />;
                    }

                    return (
                      <button
                        key={index}
                        type="button"
                        className="flex h-16 items-center justify-center px-1 py-3 text-2xl font-bold leading-none text-[#2d4664] transition-colors hover:bg-[#f1fafd]"
                        onClick={() => playPronunciation(romaji)}
                        aria-label={`播放 ${label}（${romaji}）的读音`}
                        title={`播放 ${label} 的读音`}
                      >
                        <span className="relative inline-block text-2xl font-bold leading-none text-[#2d4664]">
                          {hira?.char}
                          {kata?.char ? (
                            <span className="ba-subtle-code absolute -bottom-2 right-full mr-0.5 text-base font-bold leading-none text-[#466397]">
                              {kata.char}
                            </span>
                          ) : null}
                          <span className="ba-subtle-code absolute -bottom-2 left-full ml-0.5 text-sm font-semibold leading-none text-[#168dc3]">
                            {romaji}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex w-16 items-center justify-center border-l border-[#e4eef4]">
                  <input type="checkbox" checked={checked} onChange={() => toggle(course.id)} className="h-5 w-5 accent-[#72daff]" aria-label={`勾选${course.title}参与练习`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-center">
        <button type="button" className="ba-button ba-button--lg" disabled={selected.length === 0} onClick={startPractice}>
          开始练习{selected.length > 0 ? `（${selected.length} 行）` : ""}
        </button>
      </div>
    </section>
  );
}
