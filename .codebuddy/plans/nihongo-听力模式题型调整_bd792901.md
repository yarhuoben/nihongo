---
name: nihongo-听力模式题型调整
overview: 将“听力”从独立题型调整为全局音频模式；选择题保留假名互选与罗马音选假名两个子类型，书写题继续手写；勾选听力后，罗马音题干改为播放音频，报告保持原题型并提供回放按钮。
todos:
  - id: remodel-question-engine
    content: 重构题型模型与出题逻辑，恢复罗马音选择题
    status: completed
  - id: add-audio-prompt-button
    content: 使用 [skill:ba-frontend-style] 新增共享音频按钮
    status: completed
  - id: update-filter-runner
    content: 改造题型勾选与重新生成状态，加入听力模式
    status: completed
    dependencies:
      - remodel-question-engine
  - id: update-question-presentation
    content: 让选择题和书写题按提示模式显示音频或文字
    status: completed
    dependencies:
      - remodel-question-engine
      - add-audio-prompt-button
  - id: update-report-cleanup
    content: 调整报告回放逻辑并清理独立听力题代码
    status: completed
    dependencies:
      - update-filter-runner
      - update-question-presentation
---


## 用户要求
进行题型调整：选择题同时保留“假名互选”和“根据罗马音选假名”两种类型；“听力”不再作为独立题目类型，而是作为全局音频模式。

## 核心功能
- 题型勾选区保留选择题、听力、填空题、书写题四个可勾选项。
- “听力”勾选后表示开启音频模式，不单独生成题目。
- 选择题中的“根据罗马音选假名”在音频模式下改为“听读音选择假名”；未开启时仍显示罗马音文字。
- 书写题中的“根据罗马音书写假名”在音频模式下改为“听读音书写假名”，仍使用手写画布和原有识别判题。
- 音频模式下，对应题目可重复播放音频。
- 报告中题型仍显示为选择题或书写题；使用音频提示的题目显示回放按钮。
- 未开启音频模式时，相关题目恢复文字罗马音提示。
- 至少保留一种实际题型；仅开启听力模式不能生成题目。



## 技术栈选择
沿用现有项目技术栈：Vite、React、TypeScript、Tailwind CSS 与 React Router。复用现有全局音频 Hook、`assetPath()`、BA 按钮样式和扬声器图标，不引入新框架或新依赖。

## 实现方案
将 `listening` 从题目类型中移除，改由练习配置中的音频模式开关控制。题目数据结构新增提示模式字段，用于标记某道题是否以音频替代文字罗马音。出题引擎无条件恢复选择题的 `romaji-kana` 子类型，并在音频模式下仅为 `choice.romaji-kana` 与 `writing.romaji-target` 设置音频提示。

抽取共享音频提示按钮组件，供选择题、书写题和报告复用，避免三处重复播放逻辑。报告通过提示模式而非题目类型判断是否显示回放按钮，从而保持题型标签不变。

## 关键技术决策
- **音频模式独立于题型**：避免“听力题”和“使用音频提示的选择题、书写题”重复计数，符合用户确认后的语义。
- **题目记录提示模式**：比在渲染时重新推断更稳定，报告可直接复用同一字段。
- **共享音频按钮**：复用全局单例 Audio，重复点击只重置同一个实例，不创建额外 DOM 音频标签。
- **保持原有书写判题**：`targetChar`、画布、`onAnswered()` 与 OCR 流程不变，仅替换题干提示表现形式。
- **保留种子化随机**：音频模式加入随机种子与 `useMemo` 依赖，确保重新生成结果可复现且模式变化立即反映到题目数据。

## 性能与可靠性
- 出题为单次线性遍历题库，复杂度 O(n)，不增加额外网络请求。
- 音频播放复用现有单例，不随题目数量增长创建 Audio 对象。
- 报告只读取题目已有字段，不二次生成数据。
- 仅开启听力模式时不生成题目，并给出明确提示，避免空白练习。
- 保持至少一种实际题型不可取消，防止无效配置。

## 实现注意事项
- 默认沿用当前界面的听力勾选状态，即音频模式默认开启。
- `kana-pair` 选择题与书写题不受音频模式影响。
- 报告中音频题不要显示罗马音文字，只显示提示说明与回放按钮，避免回顾时直接暴露答案。
- 提示按钮行为：选择题仍闪烁正确答案并在 2 秒后收起；书写题仍切换描红引导。
- 完成后先执行 `pnpm lint`，再执行 `pnpm exec tsc --noEmit`；不运行 build。

## 架构与数据流
题型配置区负责收集实际题型与音频模式；`TestRunner` 将两者传给出题引擎；出题引擎生成带提示模式的题目；答题组件根据题目子类型和提示模式显示文字或音频；报告组件根据提示模式显示回放按钮并保持原题型标签。

## 目录结构
```text
d:/workspace/nihongo-vite/
├── src/
│   ├── lib/
│   │   └── test/
│   │       ├── types.ts                    # [MODIFY] QuestionType 移除 listening；ChoiceQuestion.subtype 恢复 romaji-kana；BaseQuestion 增加 promptMode；删除 ListeningQuestion 定义。
│   │       ├── generate-questions.ts        # [MODIFY] BuildInput 增加 audioMode；删除独立听力出题；恢复 choice-romaji-*；为相关题目设置 promptMode 与音频提示文案。
│   │       └── report.ts                    # [MODIFY] 删除听力题类型标签与听力题分支；ReportRow 增加 promptMode；正确答案和选项仅按选择题处理。
│   ├── components/
│   │   ├── test/
│   │   │   ├── AudioPromptButton.tsx        # [NEW] 共享 BA 风格音频播放按钮，封装扬声器图标、useAudioPlayer 与 assetPath 音频路径。
│   │   │   ├── TypeFilter.tsx               # [MODIFY] 听力选项改为音频模式开关；实际题型至少保留一项；文案说明听力不单独生成题目。
│   │   │   ├── TestRunner.tsx               # [MODIFY] 分离实际题型状态与音频模式状态；重新生成时应用两者；随机种子包含音频模式。
│   │   │   ├── ChoiceQuestion.tsx           # [MODIFY] 根据 subtype 与 promptMode 显示文字罗马音或音频按钮，保留选项与提示逻辑。
│   │   │   ├── WritingQuestion.tsx          # [MODIFY] romaji-target 音频模式下显示播放按钮，画布与 OCR 提交逻辑保持不变。
│   │   │   └── ListeningQuestion.tsx        # [DELETE] 独立听力题组件不再使用。
│   │   └── TestSession.tsx                  # [MODIFY] 删除独立听力题渲染；报告按 promptMode 显示回放；提示与题目标签按实际题型处理。



## Agent Extensions
### Skill
- **ba-frontend-style**
  - Purpose: 确保新增音频按钮、题型勾选与提示反馈沿用蔚蓝档案风格的藏青、天蓝、圆角标题与轻快反馈。
  - Expected outcome: 音频模式相关界面与现有练习界面视觉一致，无需大幅改造既有布局。

