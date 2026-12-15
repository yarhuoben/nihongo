import { defineKanaCourse } from "./_helpers";

export const kanaSa = defineKanaCourse(
  {
    id: "kana-sa",
    title: "さ行",
    description: "注意し读作 shi、す读作 su：さ、し、す、せ、そ。",
    badge: "清音 03",
    video: {
      type: "iframe",
      src: "//player.bilibili.com/player.html?isOutside=true&bvid=BV1PM9YBvEQs&p=4",
    },
    practice: { enabled: true },
  },
  [
    ["さ", "sa"],
    ["し", "shi"],
    ["す", "su"],
    ["せ", "se"],
    ["そ", "so"],
  ],
);
