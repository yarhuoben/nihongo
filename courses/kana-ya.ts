import { defineKanaCourse } from "./_helpers";

export const kanaYa = defineKanaCourse(
  {
    id: "kana-ya",
    title: "や行",
    description: "や行只有三个基本假名：や、ゆ、よ。",
    badge: "清音 08",
    video: {
      type: "iframe",
      src: "//player.bilibili.com/player.html?isOutside=true&bvid=BV1PM9YBvEQs&p=9",
    },
    practice: { enabled: true },
  },
  [
    ["や", "ya"],
    ["ゆ", "yu"],
    ["よ", "yo"],
  ],
);
