import type { InferenceSession } from "onnxruntime-web";
import { assetPath } from "@/lib/assetPath";
import type { OcrResult, WritingEvaluation, WritingEvaluationInput } from "@/lib/test/types";

const MODEL_PATH = assetPath("models/model.fp16.onnx");
const LABELS_PATH = assetPath("models/labels.json");
const INPUT_SIZE = 128;
const INFERENCE_TIMEOUT_MS = 15000;

interface LabelEntry {
  index: number;
  char: string;
  codepoint: string;
}

let sessionPromise: Promise<InferenceSession> | null = null;
let labelsPromise: Promise<LabelEntry[]> | null = null;

/** 预热模型、标签与 WASM 运行时；失败时复位缓存，后续识别可重试。 */
export function warmupOcr(): Promise<void> {
  return Promise.all([loadSession(), loadLabels(), import("onnxruntime-web")])
    .then(() => undefined)
    .catch(() => undefined);
}

async function loadSession(): Promise<InferenceSession> {
  if (!sessionPromise) {
    sessionPromise = import("onnxruntime-web")
      .then((ort) => {
        ort.env.wasm.numThreads = 1;
        ort.env.wasm.wasmPaths = {
          wasm: assetPath("ort/ort-wasm-simd-threaded.wasm"),
          mjs: assetPath("ort/ort-wasm-simd-threaded.mjs"),
        };
        return ort.InferenceSession.create(MODEL_PATH, {
          executionProviders: ["wasm"],
          graphOptimizationLevel: "all",
        });
      })
      .catch((error: unknown) => {
        sessionPromise = null;
        console.error("OCR 模型加载失败", error);
        throw error;
      });
  }
  return sessionPromise;
}

async function loadLabels(): Promise<LabelEntry[]> {
  if (!labelsPromise) {
    labelsPromise = fetch(LABELS_PATH)
      .then((response) => {
        if (!response.ok) throw new Error(`labels.json HTTP ${response.status}`);
        return response.json() as Promise<LabelEntry[]>;
      })
      .catch((error: unknown) => {
        labelsPromise = null;
        console.error("OCR 标签加载失败", error);
        throw error;
      });
  }
  return labelsPromise;
}

function toTensor(input: Float32Array, TensorClass: typeof import("onnxruntime-web").Tensor) {
  return new TensorClass("float32", input, [1, 1, INPUT_SIZE, INPUT_SIZE]);
}

function softmax(values: Float32Array): Float32Array {
  let max = -Infinity;
  values.forEach((value) => {
    if (value > max) max = value;
  });
  const output = new Float32Array(values.length);
  let sum = 0;
  for (let i = 0; i < values.length; i += 1) {
    const exp = Math.exp(values[i] - max);
    output[i] = exp;
    sum += exp;
  }
  for (let i = 0; i < output.length; i += 1) output[i] /= sum;
  return output;
}

function failedResult(reason: string): WritingEvaluation {
  const ocr: OcrResult = { recognizedChar: "识别失败", confidence: 0, status: "failed" };
  return { accepted: false, score: 0, feedback: reason, ocr };
}

function imageToFloat32(image: ImageData | null | undefined): Float32Array | null {
  if (!image || image.width !== INPUT_SIZE || image.height !== INPUT_SIZE) return null;
  const pixels = new Float32Array(INPUT_SIZE * INPUT_SIZE);
  for (let i = 0; i < pixels.length; i += 1) {
    pixels[i] = image.data[i * 4];
  }
  return pixels;
}

/** 浏览器端本地 OCR：模型内部完成二值化、裁剪、补边和缩放，宿主只提供 128×128 灰度图。 */
export async function evaluateHandwriting(input: WritingEvaluationInput): Promise<WritingEvaluation> {
  const pixels = imageToFloat32(input.imageData);
  if (!pixels) return failedResult("书写图像无效");

  try {
    const [session, labels, ort] = await Promise.all([loadSession(), loadLabels(), import("onnxruntime-web")]);
    const tensor = toTensor(pixels, ort.Tensor);
    let timer = 0;
    const timeout = new Promise<never>((_, reject) => {
      timer = window.setTimeout(() => reject(new Error("OCR 推理超时")), INFERENCE_TIMEOUT_MS);
    });
    const outputs = await Promise.race([
      session.run({ input: tensor }, ["logits"]),
      timeout,
    ]).finally(() => window.clearTimeout(timer));
    const logits = outputs.logits.data as Float32Array;
    const probabilities = softmax(logits);
    let bestIndex = 0;
    for (let i = 1; i < probabilities.length; i += 1) {
      if (probabilities[i] > probabilities[bestIndex]) bestIndex = i;
    }
    const recognizedChar = labels[bestIndex]?.char ?? "";
    if (!recognizedChar) return failedResult("标签解析失败");
    const confidence = probabilities[bestIndex];
    const acceptedChars = input.question.acceptedChars ?? [input.question.targetChar];
    const status: OcrResult["status"] = acceptedChars.includes(recognizedChar) ? "correct" : "wrong";
    const ocr: OcrResult = { recognizedChar, confidence, status };
    return {
      accepted: status === "correct",
      score: confidence,
      feedback: status === "correct" ? `识别正确：${recognizedChar}` : `识别为 ${recognizedChar}`,
      ocr,
    };
  } catch (error) {
    console.error("OCR 识别失败", error);
    return failedResult("OCR 识别失败");
  }
}
