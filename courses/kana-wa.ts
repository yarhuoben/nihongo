import { defineKanaCourse } from "./_helpers";

export const kanaWa = defineKanaCourse(
  {
    id: "kana-wa",
    title: "わ行",
    description: "わ、を与拨音ん，完成平假名清音的最后一块。",
    badge: "清音 10",
    video: {
      type: "iframe",
      src: "//player.bilibili.com/player.html?isOutside=true&bvid=BV1PM9YBvEQs&p=11",
    },
    practice: { enabled: true },
  },
  [
    ["わ", "wa"],
    ["を", "wo"],
    ["ん", "n"],
  ],
);
