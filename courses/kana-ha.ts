import { defineKanaCourse } from "./_helpers";

export const kanaHa = defineKanaCourse(
  {
    id: "kana-ha",
    title: "は行",
    description: "注意ふ读作 fu：は、ひ、ふ、へ、ほ。",
    badge: "清音 06",
    video: {
      type: "iframe",
      src: "//player.bilibili.com/player.html?isOutside=true&bvid=BV1PM9YBvEQs&p=7",
    },
    practice: { enabled: true },
  },
  [
    ["は", "ha"],
    ["ひ", "hi"],
    ["ふ", "fu"],
    ["へ", "he"],
    ["ほ", "ho"],
  ],
);
