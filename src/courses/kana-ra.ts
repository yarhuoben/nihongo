import { defineKanaCourse } from "./_helpers";

export const kanaRa = defineKanaCourse(
  {
    id: "kana-ra",
    title: "ら行",
    description: "辅音 r 与元音组合：ら、り、る、れ、ろ。",
    badge: "清音 09",
    video: {
      type: "iframe",
      src: "//player.bilibili.com/player.html?isOutside=true&bvid=BV1PM9YBvEQs&p=10",
    },
    practice: { enabled: true },
  },
  [
    ["ら", "ra"],
    ["り", "ri"],
    ["る", "ru"],
    ["れ", "re"],
    ["ろ", "ro"],
  ],
);
