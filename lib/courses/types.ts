export type CourseCategory = "basic" | "kana" | "word" | "scene";

export type CourseKind = "tracing";

export interface CourseItem {
  id: string;
  char: string;
  romaji: string;
  type?: "hira" | "kata";
  hint?: string;
}

export interface TracingConfig {
  /** 是否启用字帖功能，默认 true */
  enabled?: boolean;
  /** 是否显示淡色假名底稿，默认 true */
  showGuide?: boolean;
  /** 默认笔宽，默认 10 */
  brushWidth?: number;
}

export type VideoConfig =
  | { type: "iframe"; src: string; title?: string }
  | { type: "video"; src: string; title?: string };

export interface PracticeConfig {
  /** 是否参与五十音图的勾选练习 */
  enabled: boolean;
  /** 练习页路径，默认 /practice */
  path?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  kind: CourseKind;
  badge: string;
  items: CourseItem[];
  /** 存在即启用字帖功能；不配置则本课程不提供字帖 */
  tracing?: TracingConfig;
  /** 课程开篇教学视频 */
  video?: VideoConfig;
  /** 练习配置 */
  practice?: PracticeConfig;
}
