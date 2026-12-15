import { defineKanaCourse } from "./_helpers";

export const kanaA = defineKanaCourse(
  {
    id: "kana-a",
    title: "あ行",
    description: "元音起点：あ、い、う、え、お，先找到书写节奏。",
    badge: "清音 01",
    video: {
      type: "iframe",
      src: "//player.bilibili.com/player.html?isOutside=true&aid=116492481928599&bvid=BV1PM9YBvEQs&cid=37967365187&p=2",
    },
    practice: { enabled: true },
  },
  [
    ["あ", "a"],
    ["い", "i"],
    ["う", "u"],
    ["え", "e"],
    ["お", "o"],
  ],
);
