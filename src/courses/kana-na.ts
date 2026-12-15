import { defineKanaCourse } from "./_helpers";

export const kanaNa = defineKanaCourse(
  {
    id: "kana-na",
    title: "な行",
    description: "辅音 n 与元音组合：な、に、ぬ、ね、の。",
    badge: "清音 05",
    video: {
      type: "iframe",
      src: "//player.bilibili.com/player.html?isOutside=true&bvid=BV1PM9YBvEQs&p=6",
    },
    practice: { enabled: true },
  },
  [
    ["な", "na"],
    ["に", "ni"],
    ["ぬ", "nu"],
    ["ね", "ne"],
    ["の", "no"],
  ],
);
