# 霓虹档案

课程式日语学习网站，界面采用蔚蓝档案（BA）风格。基于 Vite + React 19 + TypeScript，功能包括课程目录、课程视频、五十音 canvas 字帖临摹、选择/填空/书写练习、本地 ONNX OCR 识别与练习报告。

## 启动

```bash
pnpm install
pnpm dev
```

打开 http://localhost:3000 进入课程目录。

## 主要路由

- `/`：课程目录
- `/kana`：五十音图，可勾选行后进入练习
- `/practice?rows=kana-a,kana-ka`：练习问卷
- `/courses/:courseId`：课程学习页

路由使用 `react-router-dom` 的 `BrowserRouter`。

## 课程如何加载

- 课程配置位于 `src/courses/`，每门课一个 TypeScript 模块，通过 `defineKanaCourse` 导出 `Course` 对象；每课同时含平假名与片假名练习项。
- `src/courses/index.ts` 是注册表：新配置写好后在此数组登记，即可被课程目录与 `/courses/:courseId` 路由读取。
- 类型定义见 `src/lib/courses/types.ts`；分类与查询入口见 `src/lib/courses/registry.ts`。
- canvas 字帖封装在 `src/components/TracingCanvas.tsx`，坐标与绘制工具在 `src/lib/tracing.ts`。
- 练习出题、报告与 OCR 逻辑位于 `src/lib/test/`。

## 静态资源与 OCR

- BA 样式、品牌标志、模型与 WASM 均位于 `public/`。
- ONNX 模型：`public/models/model.fp16.onnx`
- 标签表：`public/models/labels.json`
- WASM 资源：`public/ort/`
- 如更新 `onnxruntime-web`，运行 `pnpm run copy:ort` 重新复制 WASM 文件。

## 验证

```bash
pnpm lint
pnpm exec tsc --noEmit
```
