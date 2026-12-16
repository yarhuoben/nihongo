import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from "react";
import TracingCanvas, { type TracingCanvasHandle } from "@/components/TracingCanvas";
import AudioPromptButton from "@/components/test/AudioPromptButton";
import { defaultWritingEvaluator } from "@/lib/test/answers";
import type {
  QuestionAnswer,
  WritingEvaluation,
  WritingQuestion as WritingQuestionType,
} from "@/lib/test/types";

export interface WritingQuestionHandle {
  evaluate: () => Promise<WritingEvaluation>;
}

interface WritingQuestionProps {
  question: WritingQuestionType;
  hintVisible: boolean;
  onAnswered: (answer: QuestionAnswer) => void;
}

const WritingQuestion = forwardRef<WritingQuestionHandle, WritingQuestionProps>(function WritingQuestion(
  { question, hintVisible, onAnswered },
  ref,
) {
  const canvasRef = useRef<TracingCanvasHandle>(null);
  const audioPrompt = question.subtype === "romaji-target" && question.promptMode === "audio";
  const [strokeCount, setStrokeCount] = useState(0);
  const [evaluation, setEvaluation] = useState<WritingEvaluation | null>(null);

  const handleStrokeCountChange = (count: number) => {
    setStrokeCount(count);
    setEvaluation(null);
    onAnswered({
      value: count > 0 ? "已书写" : "",
      strokes: canvasRef.current?.getStrokes() ?? [],
    });
  };

  const evaluate = useCallback(async () => {
    const imageData = canvasRef.current?.getInkImage(128) ?? null;
    const result = await defaultWritingEvaluator.evaluate({
      question,
      strokes: canvasRef.current?.getStrokes() ?? [],
      imageData,
    });
    setEvaluation(result);
    onAnswered({
      value: result.ocr?.recognizedChar ?? (result.ocr?.status === "failed" ? "识别失败" : "已书写"),
      correct: result.ocr?.status === "correct",
      ocr: result.ocr,
      strokes: canvasRef.current?.getStrokes() ?? [],
    });
    return result;
  }, [question, onAnswered]);

  useImperativeHandle(ref, () => ({ evaluate }), [evaluate]);

  return (
    <div className="flex flex-col gap-5">
      <div className="text-center">
        <p className="ba-subtle-code m-0 text-sm font-bold text-[#466397]">{question.promptHint}</p>
        {audioPrompt ? (
          <div className="mt-3 flex flex-col items-center gap-2">
            <AudioPromptButton prompt={question.prompt} />
            <p className="ba-help m-0 text-xs">可重复播放</p>
          </div>
        ) : (
          <p className="m-0 break-all text-4xl font-bold text-[#2d4664]">{question.prompt}</p>
        )}
      </div>
      <TracingCanvas
        key={question.id}
        ref={canvasRef}
        char={question.targetChar}
        brushWidth={10}
        guideVisible={hintVisible}
        onStrokeCountChange={handleStrokeCountChange}
      />
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          className="ba-button ba-button--sm ba-button--flat ba-button--secondary"
          onClick={() => canvasRef.current?.clear()}
        >
          清空画布
        </button>
        <button
          type="button"
          className="ba-button ba-button--sm ba-button--flat ba-button--secondary"
          onClick={evaluate}
          disabled={strokeCount === 0}
        >
          立即识别
        </button>
      </div>
      {evaluation?.feedback ? (
        <p className={`text-center text-sm font-bold ${evaluation.ocr?.status === "wrong" || evaluation.ocr?.status === "failed" ? "text-[#913333]" : "text-[#168dc3]"}`}>
          {evaluation.feedback}
        </p>
      ) : null}
      <p className="ba-help text-center">点击下一题时会自动识别，结果会写入练习报告。</p>
    </div>
  );
});

export default WritingQuestion;
