import { defineKanaCourse } from "./_helpers";

export const kanaTa = defineKanaCourse(
  {
    id: "kana-ta",
    title: "た行",
    description: "注意ち读作 chi、つ读作 tsu：た、ち、つ、て、と。",
    badge: "清音 04",
    video: {
      type: "iframe",
      src: "//player.bilibili.com/player.html?isOutside=true&bvid=BV1PM9YBvEQs&p=5",
    },
    practice: { enabled: true },
  },
  [
    ["た", "ta"],
    ["ち", "chi"],
    ["つ", "tsu"],
    ["て", "te"],
    ["と", "to"],
  ],
);
