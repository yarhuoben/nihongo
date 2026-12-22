import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Course } from "@/lib/courses/types";
import CourseHeader from "@/components/CourseHeader";
import { createProgressStore } from "@/lib/progress/types";
import KanaPicker from "@/components/KanaPicker";
import CourseVideo from "@/components/CourseVideo";
import TracingCanvas, { type TracingCanvasHandle } from "@/components/TracingCanvas";
import TracingControls from "@/components/TracingControls";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { useToast } from "@/hooks/useToast";
import BaToast from "@/components/BaToast";
import { defaultWritingEvaluator } from "@/lib/test/answers";
import { warmupOcr } from "@/lib/test/ocr";
import type { WritingEvaluation, WritingQuestion } from "@/lib/test/types";
import { useCourseCompletion } from "@/lib/progress/use-course-completion";
import { assetPath } from "@/lib/assetPath";

export default function CourseWorkbench({ course }: { course: Course }) {
  const tracingConfig = course.tracing;
  const tracingEnabled = tracingConfig?.enabled !== false && tracingConfig !== undefined;
  const [activeId, setActiveId] = useState(course.items[0]?.id ?? "");
  const [brushWidth, setBrushWidth] = useState(tracingConfig?.brushWidth ?? 10);
  const [guideVisible, setGuideVisible] = useState(tracingConfig?.showGuide ?? true);
  const [strokeCount, setStrokeCount] = useState(0);
  const [ocrBusy, setOcrBusy] = useState(false);
  const [ocrFeedback, setOcrFeedback] = useState<WritingEvaluation | null>(null);
  const canvasRef = useRef<TracingCanvasHandle>(null);
  const ocrRequestRef = useRef(0);
  const { play } = useAudioPlayer();
  const { toast, showToast } = useToast();
  const completedCourses = useCourseCompletion();
  const courseCompleted = completedCourses.has(course.id);
  const progressStore = useMemo(() => createProgressStore([course]), [course]);

  const subscribe = useCallback((listener: () => void) => progressStore.subscribe(listener), [progressStore]);
  const getSnapshot = useCallback(() => progressStore.getCourseProgress(course.id), [progressStore, course.id]);
  const progress = useSyncExternalStore(subscribe, getSnapshot, () => 0);
  const completedKey = useSyncExternalStore(
    subscribe,
    () =>
      course.items
        .filter(item => progressStore.getItemProgress(course.id, item.id) > 0)
        .map(item => item.id)
        .join("|"),
    () => "",
  );
  const completedIds = useMemo(() => new Set(completedKey ? completedKey.split("|") : []), [completedKey]);

  useEffect(() => {
    if (tracingEnabled) void warmupOcr();
  }, [tracingEnabled]);

  const activeItem = course.items.find(item => item.id === activeId) ?? course.items[0];

  const handleSelect = (itemId: string) => {
    ocrRequestRef.current += 1;
    setActiveId(itemId);
    setStrokeCount(0);
    setOcrBusy(false);
    setOcrFeedback(null);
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

  const handleForceProgress = () => {
    if (!activeItem || progressStore.getItemProgress(course.id, activeItem.id) > 0) return;
    progressStore.markPracticed(course.id, activeItem.id);
  };

  const handleRecognize = async () => {
    if (!activeItem || ocrBusy || strokeCount === 0) return;
    const requestId = ocrRequestRef.current + 1;
    ocrRequestRef.current = requestId;
    setOcrBusy(true);
    setOcrFeedback(null);

    const question: WritingQuestion = {
      id: `course-${course.id}-${activeItem.id}`,
      type: "writing",
      subtype: "romaji-target",
      sourceItemId: activeItem.id,
      prompt: activeItem.char,
      promptHint: "请书写当前假名",
      targetChar: activeItem.char,
      targetType: activeItem.type ?? "hira",
      acceptedChars: [activeItem.char],
    };

    const result = await defaultWritingEvaluator.evaluate({
      question,
      strokes: canvasRef.current?.getStrokes() ?? [],
      imageData: canvasRef.current?.getInkImage(128) ?? null,
    });

    if (requestId !== ocrRequestRef.current) return;
    setOcrBusy(false);

    setOcrFeedback(result);
    if (result.ocr?.status === "correct") {
      progressStore.markPracticed(course.id, activeItem.id);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-8">
      <CourseHeader
        badge={course.badge}
        title={course.title}
        description={course.description}
        backTo="/"
        backLabel="返回课程目录"
        extra={
          tracingEnabled && activeItem ? (
            <div
              className="ba-progress-ring"
              style={{ "--ba-progress": progress } as CSSProperties}
              role="img"
              aria-label={`课程进度 ${progress}%`}
              title={`课程进度 ${progress}%`}
            >
              <span className="ba-progress-ring__label">{progress}%</span>
            </div>
          ) : null
        }
      />

      {course.video ? <CourseVideo video={course.video} /> : null}

      {activeItem ? (
        <>
          <section className="ba-panel">
            <h2 className="ba-title-cn text-lg text-[#2d4c72]">选择本课假名</h2>
            <p className="ba-help">点选一个假名，{tracingEnabled ? "字帖会切换到对应的练习字" : "下方展示对应的假名"}；右上角对勾表示已完成。</p>
            <KanaPicker items={course.items} activeId={activeItem.id} completedIds={completedIds} onSelect={handleSelect} />
          </section>

          {tracingEnabled ? (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,340px)]">
              <section className="ba-panel flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="ba-title-cn text-lg text-[#2d4c72]">字帖 · {activeItem.char}</h2>
                  <span className="ba-tag ba-subtle-code">{activeItem.romaji}</span>
                  <button type="button" className="ba-button ba-button--sm ba-button--flat ba-button--secondary ba-button--icon ml-auto shrink-0" onClick={handlePlayPronunciation} aria-label={`播放 ${activeItem.char} 的读音`} title="播放读音">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="#2d4664" />
                      <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="#168dc3" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <TracingCanvas ref={canvasRef} char={activeItem.char} brushWidth={brushWidth} guideVisible={guideVisible} onStrokeCountChange={setStrokeCount} />
                <p className="ba-help">{activeItem.hint ?? (tracingConfig?.showGuide === false ? `参考上方假名 ${activeItem.char}（${activeItem.romaji}）在米字格中书写，写完可撤销或清空重来。` : `沿着淡色 ${activeItem.char} 的字形自由描红，写完可撤销或清空重来。`)}</p>
              </section>

              <aside className="flex flex-col gap-5">
                <section className="ba-panel">
                  <h2 className="ba-title-cn mb-3 text-lg text-[#2d4c72]">书写控制</h2>
                  <TracingControls canUndo={strokeCount > 0} brushWidth={brushWidth} guideVisible={guideVisible} showGuideControl={tracingConfig?.showGuide !== false} onUndo={() => canvasRef.current?.undo()} onClear={() => canvasRef.current?.clear()} onNext={handleNext} onBrushWidthChange={setBrushWidth} onGuideVisibleChange={setGuideVisible} />
                </section>
                <section className="ba-panel flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h2 className="ba-title-cn text-lg text-[#2d4c72]" style={{ margin: 0 }}>
                      笔迹识别
                    </h2>
                    <button type="button" className="ba-button ba-button--sm ba-button--flat ml-auto" onClick={handleRecognize} disabled={strokeCount === 0 || ocrBusy} aria-busy={ocrBusy}>
                      {ocrBusy ? "识别中…" : "开始识别"}
                    </button>
                  </div>
                  {ocrFeedback ? (
                    <div className={`grid gap-3 rounded-[7px] border-2 border-solid bg-white p-3 sm:grid-cols-2 ${ocrFeedback.ocr?.status === "correct" ? "border-[#72daff]" : "border-[#c94c4c]"}`}>
                      <div className="flex flex-col gap-2">
                        <p className={`m-0 text-sm font-bold ${ocrFeedback.ocr?.status === "correct" ? "text-[#168dc3]" : "text-[#913333]"}`}>{ocrFeedback.feedback ?? (ocrFeedback.ocr?.status === "correct" ? "识别正确" : "识别未通过")}</p>
                        {ocrFeedback.ocr?.status !== "correct" && !completedIds.has(activeItem.id) ? (
                          <button type="button" className="ba-button ba-button--sm ba-button--flat ba-button--secondary self-start" onClick={handleForceProgress}>
                            跳过假名
                          </button>
                        ) : null}
                      </div>
                      <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-[#4c5866]">
                        <dt className="font-bold text-[#466397]">目标</dt>
                        <dd className="ba-subtle-code m-0 text-right font-bold text-[#2d4664]">{activeItem.char}</dd>
                        <dt className="font-bold text-[#466397]">识别</dt>
                        <dd className="ba-subtle-code m-0 text-right font-bold text-[#2d4664]">{ocrFeedback.ocr?.recognizedChar ?? "—"}</dd>
                        <dt className="font-bold text-[#466397]">置信度</dt>
                        <dd className="ba-subtle-code m-0 text-right font-bold text-[#2d4664]">{ocrFeedback.ocr ? `${Math.round(ocrFeedback.ocr.confidence * 100)}%` : "—"}</dd>
                      </dl>
                    </div>
                  ) : null}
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
                  {course.practice?.enabled ? (
                    <>
                      {courseCompleted ? (
                        <Link to={`${course.practice.path ?? "/practice"}?rows=${course.id}`} className="ba-button ba-button--flat ba-button--block mt-4">
                          前往练习
                        </Link>
                      ) : (
                        <button type="button" className="ba-button ba-button--flat ba-button--block mt-4" aria-disabled="true" onClick={() => showToast("请先完成课程，再进行练习。")}>
                          前往练习
                        </button>
                      )}
                    </>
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
                <button type="button" className="ba-button ba-button--sm ba-button--flat ba-button--secondary ba-button--icon ml-auto shrink-0" onClick={handlePlayPronunciation} aria-label={`播放 ${activeItem.char} 的读音`} title="播放读音">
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
      {toast ? <BaToast message={toast.message} toastId={toast.id} /> : null}
    </div>
  );
}
