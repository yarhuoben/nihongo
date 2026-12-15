import { defineKanaCourse } from "./_helpers";

export const start = defineKanaCourse({
  id: "start",
  category: "basic",
  title: "前言",
  description: "初学必看！日语的构成",
  badge: "入门",
  video: {
    type: "iframe",
    src: "//player.bilibili.com/player.html?isOutside=true&bvid=BV1PM9YBvEQs&p=1",
  },
});
