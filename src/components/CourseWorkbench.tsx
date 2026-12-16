import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import type { Course } from "@/lib/courses/types";
import { createProgressStore } from "@/lib/progress/types";
import KanaPicker from "@/components/KanaPicker";
import CourseVideo from "@/components/CourseVideo";
import TracingCanvas, { type TracingCanvasHandle } from "@/components/TracingCanvas";
import TracingControls from "@/components/TracingControls";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { assetPath } from "@/lib/assetPath";

export default function CourseWorkbench({ course }: { course: Course }) {
  const tracingConfig = course.tracing;
  const tracingEnabled = tracingConfig?.enabled !== false && tracingConfig !== undefined;
  const [activeId, setActiveId] = useState(course.items[0]?.id ?? "");
  const [brushWidth, setBrushWidth] = useState(tracingConfig?.brushWidth ?? 10);
  const [guideVisible, setGuideVisible] = useState(tracingConfig?.showGuide ?? true);
  const [strokeCount, setStrokeCount] = useState(0);
  const canvasRef = useRef<TracingCanvasHandle>(null);
  const { play } = useAudioPlayer();
  const progressStore = useMemo(() => createProgressStore([course]), [course]);

  const subscribe = useCallback((listener: () => void) => progressStore.subscribe(listener), [progressStore]);
  const getSnapshot = useCallback(() => progressStore.getCourseProgress(course.id), [progressStore, course.id]);
  const progress = useSyncExternalStore(subscribe, getSnapshot, () => 0);

  const activeItem = course.items.find(item => item.id === activeId) ?? course.items[0];

  const handleSelect = (itemId: string) => {
    setActiveId(itemId);
    setStrokeCount(0);
    canvasRef.current?.clear();
  };

  const handleNext = () => {
    if (!activeItem) return;
    const index = course.items.findIndex(item => item.id === activeItem.id);
    handleSelect(course.items[(index + 1) % course.items.length].id);
  };

  const handlePlayPronunciation = () => {
    if (!activeItem) return;
    play(assetPath(`audio/${activeItem.romaji}.wav`));
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-8">
      <section className="flex flex-wrap items-center gap-3">
        <h1 className="ba-title-cn text-3xl text-[#2d4c72]">{course.title}</h1>
        <span className="ba-tag">{course.badge}</span>
        <p className="text-sm text-[#4c5866]">{course.description}</p>
        {tracingEnabled && activeItem ? (
          <div className="ml-auto flex items-center gap-2 text-sm font-bold text-[#2d4664]">
            <span>课程进度</span>
            <progress className="ba-progress w-24" value={progress} max={100} aria-label="课程进度" />
            <span className="ba-subtle-code w-10 text-right">{progress}%</span>
          </div>
        ) : null}
      </section>

      {course.video ? <CourseVideo video={course.video} /> : null}

      {activeItem ? (
        <>
          <section className="ba-panel">
            <h2 className="ba-title-cn text-lg text-[#2d4c72]">选择本课假名</h2>
            <p className="ba-help">点选一个假名，{tracingEnabled ? "字帖会切换到对应的练习字" : "下方展示对应的假名"}。</p>
            <KanaPicker items={course.items} activeId={activeItem.id} onSelect={handleSelect} />
          </section>

          {tracingEnabled ? (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,340px)]">
              <section className="ba-panel flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="ba-title-cn text-lg text-[#2d4c72]">字帖 · {activeItem.char}</h2>
                  <span className="ba-tag ba-subtle-code">{activeItem.romaji}</span>
                  <button
                    type="button"
                    className="ba-button ba-button--sm ba-button--flat ba-button--secondary ba-button--icon ml-auto shrink-0"
                    onClick={handlePlayPronunciation}
                    aria-label={`播放 ${activeItem.char} 的读音`}
                    title="播放读音"
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="#2d4664" />
                      <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="#168dc3" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <TracingCanvas ref={canvasRef} char={activeItem.char} brushWidth={brushWidth} guideVisible={guideVisible} onStrokeCountChange={setStrokeCount} onPractice={() => progressStore.markPracticed(course.id, activeItem.id)} />
                <p className="ba-help">{activeItem.hint ?? (tracingConfig?.showGuide === false ? `参考上方假名 ${activeItem.char}（${activeItem.romaji}）在米字格中书写，写完可撤销或清空重来。` : `沿着淡色 ${activeItem.char} 的字形自由描红，写完可撤销或清空重来。`)}</p>
              </section>

              <aside className="flex flex-col gap-5">
                <section className="ba-panel">
                  <h2 className="ba-title-cn mb-3 text-lg text-[#2d4c72]">书写控制</h2>
                  <TracingControls canUndo={strokeCount > 0} brushWidth={brushWidth} guideVisible={guideVisible} showGuideControl={tracingConfig?.showGuide !== false} onUndo={() => canvasRef.current?.undo()} onClear={() => canvasRef.current?.clear()} onNext={handleNext} onBrushWidthChange={setBrushWidth} onGuideVisibleChange={setGuideVisible} />
                </section>
                <section className="ba-panel">
                  <h2 className="ba-title-cn mb-3 text-lg text-[#2d4c72]">本课统计</h2>
                  <dl className="flex flex-col gap-2 text-sm text-[#4c5866]">
                    <div className="flex justify-between">
                      <dt>当前假名</dt>
                      <dd className="ba-subtle-code font-bold text-[#2d4664]">
                        {activeItem.char} · {activeItem.romaji}
                        {activeItem.type === "kata" ? "（片）" : activeItem.type === "hira" ? "（平）" : ""}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>已画笔数</dt>
                      <dd className="ba-subtle-code font-bold text-[#2d4664]">{strokeCount}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>课程进度</dt>
                      <dd className="ba-subtle-code font-bold text-[#2d4664]">{progress}%</dd>
                    </div>
                  </dl>
                  <p className="ba-help mt-3">进度接口已抽象，后续可切换为本地存储或账号同步。</p>
                  {course.practice?.enabled ? (
                    <Link to={`${course.practice.path ?? "/practice"}?rows=${course.id}`} className="ba-button ba-button--flat ba-button--block mt-4">
                      前往练习
                    </Link>
                  ) : null}
                </section>
              </aside>
            </div>
          ) : (
            <section className="ba-panel flex flex-col items-center gap-4 py-10">
              <div className="flex w-full flex-wrap items-center gap-2">
                <h2 className="ba-title-cn text-lg text-[#2d4c72]">假名展示 · {activeItem.char}</h2>
                <span className="ba-tag ba-subtle-code">{activeItem.romaji}</span>
                <span className="ba-tag ba-subtle-code">{activeItem.type === "kata" ? "片假名" : "平假名"}</span>
                <button
                  type="button"
                  className="ba-button ba-button--sm ba-button--flat ba-button--secondary ba-button--icon ml-auto shrink-0"
                  onClick={handlePlayPronunciation}
                  aria-label={`播放 ${activeItem.char} 的读音`}
                  title="播放读音"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="#2d4664" />
                    <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="#168dc3" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <div className="flex aspect-square w-full max-w-80 items-center justify-center rounded-md border-[3px] border-[#72daff] bg-white text-[7rem] font-bold leading-none text-[#2d4664] shadow-[0_4px_0_#52616c66]">{activeItem.char}</div>
              <button type="button" className="ba-button ba-button--flat" onClick={handleNext}>
                换一个
              </button>
              <p className="ba-help text-center">本课程以认读为主，不提供字帖临摹。</p>
            </section>
          )}
        </>
      ) : null}
    </div>
  );
}
