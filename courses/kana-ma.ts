import { defineKanaCourse } from "./_helpers";

export const kanaMa = defineKanaCourse(
  {
    id: "kana-ma",
    title: "ま行",
    description: "辅音 m 与元音组合：ま、み、む、め、も。",
    badge: "清音 07",
    video: {
      type: "iframe",
      src: "//player.bilibili.com/player.html?isOutside=true&bvid=BV1PM9YBvEQs&p=8",
    },
    practice: { enabled: true },
  },
  [
    ["ま", "ma"],
    ["み", "mi"],
    ["む", "mu"],
    ["め", "me"],
    ["も", "mo"],
  ],
);
