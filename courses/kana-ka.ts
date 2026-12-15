import { defineKanaCourse } from "./_helpers";

export const kanaKa = defineKanaCourse(
  {
    id: "kana-ka",
    title: "か行",
    description: "辅音 k 与元音组合：か、き、く、け、こ。",
    badge: "清音 02",
    video: {
      type: "iframe",
      src: "//player.bilibili.com/player.html?isOutside=true&bvid=BV1PM9YBvEQs&p=3",
    },
    practice: { enabled: true },
  },
  [
    ["か", "ka"],
    ["き", "ki"],
    ["く", "ku"],
    ["け", "ke"],
    ["こ", "ko"],
  ],
);
