import { defineSongCourse } from "./_song-helpers";
import type { SongLyricDraft } from "@/lib/courses/types";

const lyricDrafts: SongLyricDraft[] = [
  {
    id: "line-1",
    start: 7.129,
    end: 10.409,
    sections: [
      { start: 7.129, end: 7.914, words: [{ text: "描いた", romaji: "e ga i ta" }], translation: "画ed" },
      { start: 7.914, end: 8.409, words: [{ text: "地図", romaji: "chi zu" }], translation: "地图" },
      { start: 8.409, end: 8.83, words: [{ text: "は", romaji: "ha(wa)" }] },
      { start: 9.066, end: 10.409, words: [{ text: "引き裂いた", romaji: "hi ki sa i ta" }], translation: "撕开ed" },
    ],
    translation: "昔日描绘的地图已破旧不堪",
  },
  {
    id: "line-2",
    start: 10.834,
    end: 14.481,
    sections: [
      {
        start: 10.834,
        end: 11.893,
        words: [
          { text: "世界", romaji: "se ka i" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      { start: 11.893, end: 12.697, words: [{ text: "あの日", romaji: "a no hi" }], translation: "那一天" },
      {
        start: 12.697,
        end: 14.481,
        words: [
          { text: "の", romaji: "no" },
          { text: "まま", romaji: "ma ma", translation: "原样，照旧" },
        ],
      },
    ],
    translation: "世界却仍是一如那日的模样",
  },
  {
    id: "line-3",
    start: 14.902,
    end: 17.193,
    sections: [
      {
        start: 14.902,
        end: 17.193,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "は", romaji: "ha(wa)" },
          { text: "また", romaji: "ma ta", translation: "又，再次" },
        ],
      },
    ],
    translation: "我又再一次地",
  },
  {
    id: "line-4",
    start: 17.36,
    end: 21.184,
    sections: [
      {
        start: 17.36,
        end: 18.536,
        words: [{ text: "誰か", romaji: "da re ka" }],
        translation: "某人",
      },
      { start: 18.546, end: 21.184, words: [{ text: "のせいにした", romaji: "no se i ni shi ta" }], translation: "归咎于ed" },
    ],
    translation: "把所有错误归咎于他人",
  },
  {
    id: "line-5",
    start: 21.856,
    end: 24.018,
    sections: [
      {
        start: 21.856,
        end: 22.555,
        words: [
          { text: "嫌", romaji: "i ya" },
          { text: "になっ", romaji: "ni na" },
        ],
        translation: "厌烦、受不了",
      },
      {
        start: 22.555,
        end: 24.018,
        words: [
          { text: "ちゃうな", romaji: "ttya u", translation: "表遗憾/无奈" },
          { text: "な", romaji: "na" },
        ],
      },
    ],
    translation: "我也好讨厌这样的自己",
  },
  {
    id: "line-6",
    start: 24.715,
    end: 26.431,
    sections: [{ start: 24.715, end: 26.431, words: [{ text: "このまま", romaji: "ko no ma ma" }], translation: "就这样" }],
    translation: "还要继续这样",
  },
  {
    id: "line-7",
    start: 26.619,
    end: 32.339,
    sections: [
      {
        start: 26.619,
        end: 27.673,
        words: [
          { text: "何", romaji: "na~ni" },
          { text: "か", romaji: "ka" },
        ],
        translation: "某物",
      },
      { start: 27.673, end: 28.135, words: [{ text: "を", romaji: "wo" }] },
      {
        start: 28.135,
        end: 30.287,
        words: [
          { text: "待ち", romaji: "ma chi" },
          { text: "続ける", romaji: "tsu du ke ru", translation: "继续" },
        ],
        translation: "复合动词，一直等",
      },
      {
        start: 30.67,
        end: 32.339,
        words: [
          { text: "フリする", romaji: "hu ri su ru", translation: "假装" },
          { text: "の", romaji: "no" },
        ],
      },
    ],
    translation: "装作有所期待的样子吗",
  },
  {
    id: "line-8",
    start: 32.691,
    end: 39.024,
    sections: [
      { start: 32.691, end: 34.056, words: [{ text: "ここから", romaji: "ko ko ka ra" }], translation: "从这里" },
      {
        start: 34.115,
        end: 35.302,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      {
        start: 35.547,
        end: 39.024,
        words: [
          { text: "やりなお", romaji: "ya ri na o", translation: "重来" },
          { text: "せますか", romaji: "se ma su ka" },
        ],
      },
    ],
    translation: "我还能从这里重新开始吗",
  },
  {
    id: "line-9",
    start: 40.466,
    end: 44.193,
    sections: [
      { start: 40.466, end: 42.178, words: [{ text: "どこまでも", romaji: "do ko ma de mo" }], translation: "无论到哪里" },
      {
        start: 42.178,
        end: 43.104,
        words: [
          { text: "行", romaji: "i" },
          { text: "ける", romaji: "ke ru", translation: "能/可以" },
        ],
      },
      {
        start: 43.104,
        end: 44.193,
        words: [
          { text: "気", romaji: "ki" },
          { text: "がした", romaji: "ga shi ta" },
        ],
        translation: "感觉",
      },
    ],
    translation: "曾以为自己世界之大无所不往",
  },
  {
    id: "line-10",
    start: 44.413,
    end: 48.137,
    sections: [
      {
        start: 44.413,
        end: 45.322,
        words: [
          { text: "あの", romaji: "a no", translation: "那个" },
          { text: "時", romaji: "to ki" },
        ],
        translation: "那时",
      },
      { start: 45.322, end: 46.225, words: [{ text: "の", romaji: "no" }] },
      {
        start: 46.225,
        end: 47.089,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      { start: 47.089, end: 48.137, words: [{ text: "どこだ", romaji: "do ko da" }], translation: "在哪里" },
    ],
    translation: "那个时候的我到底去了哪里呢",
  },
  {
    id: "line-11",
    start: 48.338,
    end: 52.246,
    sections: [
      { start: 48.338, end: 49.058, words: [{ text: "きっと", romaji: "ki tto" }], translation: "一定" },
      {
        start: 49.058,
        end: 50.992,
        words: [
          { text: "大人に", romaji: "o to na" },
          { text: "に", romaji: "ni" },
          { text: "なった", romaji: "na tta" },
        ],
        translation: "长大成人",
      },
      { start: 50.992, end: 52.246, words: [{ text: "とか", romaji: "to ka" }], translation: "列举、传闻" },
    ],
    translation: "一定早就已经长大成人了吧",
  },
  {
    id: "line-12",
    start: 52.42,
    end: 56.05,
    sections: [
      { start: 52.42, end: 53.941, words: [{ text: "そういうこと", romaji: "so u(o) i u ko to" }], translation: "这种事情" },
      {
        start: 53.941,
        end: 56.05,
        words: [
          { text: "じゃ", romaji: "jya" },
          { text: "なくて", romaji: "na ku te" },
          { text: "さ", romaji: "sa" },
        ],
        translation: "不是……而是",
      },
    ],
    translation: "然而我却始终无法如此认为",
  },
  {
    id: "line-13",
    start: 56.234,
    end: 60.061,
    sections: [
      { start: 56.234, end: 56.594, words: [{ text: "あと", romaji: "a to" }] },
      {
        start: 56.594,
        end: 58.685,
        words: [
          { text: "少し", romaji: "su ko shi~", translation: "一点点" },
          { text: "だけ", romaji: "da ke", translation: "只、仅" },
        ],
      },
      {
        start: 58.685,
        end: 60.061,
        words: [
          { text: "の", romaji: "no" },
          { text: "勇気", romaji: "yu u ki" },
          { text: "で", romaji: "de" },
        ],
      },
    ],
    translation: "明明只需要一点点的勇气",
  },
  {
    id: "line-14",
    start: 60.226,
    end: 63.949,
    sections: [
      {
        start: 60.226,
        end: 62.106,
        words: [
          { text: "変", romaji: "ka" },
          { text: "えられた", romaji: "e ra re ta" },
        ],
        translation: "(能够)改变ed",
      },
      {
        start: 62.106,
        end: 63.077,
        words: [
          { text: "明日", romaji: "a shi ta" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      { start: 63.077, end: 63.949, words: [{ text: "あった", romaji: "a tta" }] },
    ],
    translation: "就可以改变我们的明天了",
  },
  {
    id: "line-15",
    start: 64.105,
    end: 67.938,
    sections: [
      { start: 64.105, end: 65.064, words: [{ text: "それさえ", romaji: "so re sa e" }], translation: "连那个都" },
      {
        start: 65.064,
        end: 67.938,
        words: [
          { text: "気づ", romaji: "ki du", translation: "察觉" },
          { text: "けなかった", romaji: "ke na ka tsu ta", translation: "没能..." },
          { text: "んだ", romaji: "n da" },
        ],
      },
    ],
    translation: "我却连这一点都未能察觉",
  },
  {
    id: "line-16",
    start: 68.115,
    end: 74.787,
    sections: [
      { start: 68.115, end: 69.099, words: [{ text: "そんな", romaji: "so n na" }], translation: "那样的" },
      {
        start: 69.099,
        end: 70.315,
        words: [
          { text: "瞬間", romaji: "shu n ka n" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      { start: 70.315, end: 71.397, words: [{ text: "何度", romaji: "na n do" }], translation: "多少次" },
      {
        start: 71.397,
        end: 74.787,
        words: [
          { text: "あった", romaji: "a tta" },
          { text: "んだろう", romaji: "n da ro u(o)", translation: "推测" },
        ],
        translation: "应该是有的吧",
      },
    ],
    translation: "不知已迎来多少次这样的瞬间",
  },
  {
    id: "line-17",
    start: 76.151,
    end: 79.539,
    sections: [
      {
        start: 76.151,
        end: 76.879,
        words: [
          { text: "結", romaji: "mu su" },
          { text: "んだ", romaji: "n da" },
        ],
      },
      {
        start: 76.879,
        end: 77.757,
        words: [
          { text: "糸", romaji: "i to" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      {
        start: 77.757,
        end: 79.539,
        words: [
          { text: "解", romaji: "ho do" },
          { text: "いた", romaji: "i ta" },
        ],
      },
    ],
    translation: "连结在一起的丝线已经松开",
  },
  {
    id: "line-18",
    start: 79.775,
    end: 83.383,
    sections: [
      {
        start: 79.775,
        end: 80.755,
        words: [
          { text: "世界", romaji: "se ka i" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      { start: 80.755, end: 81.743, words: [{ text: "あの日", romaji: "a no hi" }], translation: "那一天" },
      {
        start: 81.743,
        end: 83.383,
        words: [
          { text: "の", romaji: "no" },
          { text: "まま", romaji: "ma ma", translation: "原样，照旧" },
        ],
      },
    ],
    translation: "世界却仍是一如那日的模样",
  },
  {
    id: "line-19",
    start: 83.723,
    end: 85.56,
    sections: [
      {
        start: 83.723,
        end: 85.56,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "は", romaji: "ha(wa)" },
          { text: "また", romaji: "ma ta", translation: "又，再次" },
        ],
      },
    ],
    translation: "我又再一次地",
  },
  {
    id: "line-20",
    start: 86.327,
    end: 89.878,
    sections: [
      {
        start: 86.327,
        end: 87.56,
        words: [
          { text: "繰", romaji: "ku" },
          { text: "り", romaji: "ri" },
          { text: "返", romaji: "ka e" },
          { text: "して", romaji: "shi te" },
        ],
      },
      { start: 87.56, end: 89.878, words: [{ text: "ばかり", romaji: "ba~ ka ri" }] },
    ],
    translation: "重蹈覆辙",
  },
  {
    id: "line-21",
    start: 90.635,
    end: 92.536,
    sections: [
      {
        start: 90.635,
        end: 91.385,
        words: [
          { text: "嫌", romaji: "i ya" },
          { text: "になっ", romaji: "ni na" },
        ],
        translation: "厌烦、受不了",
      },
      {
        start: 91.385,
        end: 92.536,
        words: [
          { text: "ちゃうな", romaji: "ttya u", translation: "表遗憾/无奈" },
          { text: "な", romaji: "na" },
        ],
      },
    ],
    translation: "我也好讨厌这样的自己",
  },
  {
    id: "line-22",
    start: 92.854,
    end: 97.702,
    sections: [
      {
        start: 92.854,
        end: 93.726,
        words: [
          { text: "身勝手", romaji: "mi ga tte", translation: "自私，任性" },
          { text: "な", romaji: "na" },
        ],
      },
      {
        start: 93.726,
        end: 95.575,
        words: [
          { text: "夢", romaji: "yu me" },
          { text: "を", romaji: "wo" },
          { text: "抱", romaji: "i da" },
          { text: "いて", romaji: "i te" },
        ],
        translation: "怀有梦想",
      },
      {
        start: 95.575,
        end: 96.501,
        words: [
          { text: "自", romaji: "mi zu ka" },
          { text: "ら", romaji: "ra" },
        ],
        translation: "亲自",
      },
      {
        start: 96.501,
        end: 97.702,
        words: [
          { text: "砕", romaji: "ku da", translation: "打碎" },
          { text: "いて", romaji: "i te" },
        ],
      },
    ],
    translation: "擅自怀抱着自私的梦想 却又自己粉碎了梦想",
  },
  {
    id: "line-23",
    start: 97.702,
    end: 99.919,
    sections: [
      {
        start: 97.702,
        end: 98.261,
        words: [
          { text: "何", romaji: "na ni" },
          { text: "が", romaji: "ga" },
        ],
      },
      { start: 98.261, end: 99.919, words: [{ text: "したいの", romaji: "shi ta~i no" }] },
    ],
    translation: "我也搞不清自己的想法了",
  },
  {
    id: "line-24",
    start: 100.064,
    end: 101.15,
    sections: [{ start: 100.064, end: 101.15, words: [{ text: "いつか", romaji: "~i tsu ka" }] }],
    translation: "有朝一日",
  },
  {
    id: "line-25",
    start: 101.404,
    end: 107.325,
    sections: [
      {
        start: 101.404,
        end: 102.881,
        words: [
          { text: "この", romaji: "ko no", translation: "这个" },
          { text: "闇", romaji: "ya mi", translation: "黑暗" },
          { text: "を", romaji: "wo" },
        ],
      },
      { start: 103.093, end: 105.507, words: [{ text: "切り裂いて", romaji: "ki ri sa i te" }], translation: "劈开" },
      { start: 105.605, end: 107.325, words: [{ text: "くれないか", romaji: "ku re na i ka" }], translation: "能否为我..." },
    ],
    translation: "会有人替我撕裂眼前的重重黑暗吗",
  },
  {
    id: "line-26",
    start: 107.325,
    end: 109.312,
    sections: [{ start: 107.325, end: 109.312, words: [{ text: "Oh my life" }] }],
    translation: "哦 我的生活",
  },
  {
    id: "line-27",
    start: 109.314,
    end: 113.058,
    sections: [
      {
        start: 109.314,
        end: 111.102,
        words: [
          { text: "僕たち", romaji: "bo ku ta chi", translation: "我们" },
          { text: "の", romaji: "no" },
        ],
      },
      {
        start: 111.343,
        end: 112.262,
        words: [
          { text: "正義", romaji: "se i(e) gi" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      { start: 112.262, end: 113.058, words: [{ text: "きっと", romaji: "ki tto", translation: "一定" }] },
    ],
    translation: "我们所坚持的正义",
  },
  {
    id: "line-28",
    start: 113.246,
    end: 117.058,
    sections: [
      {
        start: 113.246,
        end: 115.086,
        words: [
          { text: "誰か", romaji: "da re ka", translation: "某人" },
          { text: "に", romaji: "ni" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      {
        start: 115.086,
        end: 115.875,
        words: [
          { text: "邪魔", romaji: "jya ma" },
          { text: "な", romaji: "na" },
        ],
      },
      { start: 115.875, end: 117.058, words: [{ text: "ものさ", romaji: "mo no sa" }] },
    ],
    translation: "一定是他人眼中的阻碍",
  },
  {
    id: "line-29",
    start: 117.295,
    end: 121.033,
    sections: [
      { start: 117.295, end: 117.867, words: [{ text: "きっと", romaji: "ki tto", translation: "一定" }] },
      {
        start: 117.867,
        end: 119.963,
        words: [
          { text: "仕方", romaji: "shi ka ta", translation: "办法" },
          { text: "なかった", romaji: "ka tta", translation: "否定ed" },
        ],
        translation: "没有办法",
      },
      { start: 119.963, end: 121.033, words: [{ text: "とか", romaji: "to ka" }] },
    ],
    translation: "对此我们一定都无能为力吧",
  },
  {
    id: "line-30",
    start: 121.22,
    end: 124.977,
    sections: [
      { start: 121.22, end: 122.799, words: [{ text: "そういうこと", romaji: "so u(o) i u ko to" }], translation: "这种事情" },
      {
        start: 122.799,
        end: 124.977,
        words: [
          { text: "じゃ", romaji: "jya" },
          { text: "なくて", romaji: "na ku te" },
          { text: "さ", romaji: "sa" },
        ],
        translation: "不是……而是",
      },
    ],
    translation: "然而我却始终无法如此认为",
  },
  {
    id: "line-31",
    start: 125.173,
    end: 128.781,
    sections: [
      {
        start: 125.173,
        end: 126.969,
        words: [
          { text: "あと", romaji: "a to" },
          { text: "少し", romaji: "su ko shi", translation: "一点点" },
        ],
      },
      {
        start: 126.969,
        end: 128.781,
        words: [
          { text: "強く", romaji: "tsu yo ku" },
          { text: "なれば", romaji: "na re~ba", translation: "如果" },
        ],
      },
    ],
    translation: "明明只要再变强一点点",
  },
  {
    id: "line-32",
    start: 128.989,
    end: 132.89,
    sections: [
      {
        start: 128.989,
        end: 130.838,
        words: [
          { text: "守", romaji: "ma mo" },
          { text: "られる", romaji: "ra re ru" },
        ],
        translation: "被守护",
      },
      {
        start: 130.838,
        end: 131.893,
        words: [
          { text: "明日", romaji: "a shi ta" },
          { text: "が", romaji: "ga" },
        ],
      },
      { start: 131.893, end: 132.89, words: [{ text: "あって", romaji: "a tte" }] },
    ],
    translation: "就可以守护我们的明天了",
  },
  {
    id: "line-33",
    start: 133.042,
    end: 136.689,
    sections: [
      { start: 133.042, end: 133.602, words: [{ text: "全て", romaji: "su be te" }], translation: "所有,一切" },
      { start: 133.602, end: 134.861, words: [{ text: "変わった", romaji: "ka wa tta" }], translation: "变化了" },
      {
        start: 134.861,
        end: 136.689,
        words: [
          { text: "夜", romaji: "yo ru" },
          { text: "も", romaji: "mo" },
        ],
      },
    ],
    translation: "即便在一切幡然巨变的夜里",
  },
  {
    id: "line-34",
    start: 136.847,
    end: 142.352,
    sections: [
      { start: 136.847, end: 137.364, words: [{ text: "また", romaji: "ma ta" }], translation: "又，再次" },
      { start: 137.364, end: 139.294, words: [{ text: "ここからと", romaji: "ko ko ka~ra to~" }], translation: "从这里" },
      {
        start: 139.294,
        end: 142.352,
        words: [
          { text: "笑", romaji: "wa ra" },
          { text: "えたらな", romaji: "e ta ra na" },
        ],
        translation: "如果能笑出来就好了",
      },
    ],
    translation: "也能够笑言一句 我们还能从这里重新开始",
  },
  {
    id: "line-35",
    start: 142.908,
    end: 146.103,
    sections: [
      { start: 142.908, end: 144.647, words: [{ text: "捻くれた", romaji: "(hi) ne ku re~ta" }], translation: "别扭，拧巴" },
      { start: 144.647, end: 146.103, words: [{ text: "感情", romaji: "ka n jyo u(o)" }] },
    ],
    translation: "我那固执而扭曲的感情",
  },
  {
    id: "line-36",
    start: 146.103,
    end: 148.563,
    sections: [
      {
        start: 146.103,
        end: 147.779,
        words: [
          { text: "出てこ", romaji: "de te ko", translation: "出来" },
          { text: "ないで", romaji: "na i de", translation: "请不要" },
        ],
      },
      { start: 147.779, end: 148.563, words: [{ text: "ね", romaji: "ne" }] },
    ],
    translation: "请不要出现在我的眼前",
  },
  {
    id: "line-37",
    start: 148.881,
    end: 152.979,
    sections: [
      { start: 148.881, end: 149.275, words: [{ text: "きっと", romaji: "ki tto" }], translation: "一定" },
      {
        start: 149.275,
        end: 151.554,
        words: [
          { text: "変われた", romaji: "ka wa re ta", translation: "改变了" },
          { text: "んだ", romaji: "n da~" },
        ],
      },
      { start: 151.554, end: 152.979, words: [{ text: "もう", romaji: "mo u(o)~" }], translation: "已经" },
    ],
    translation: "我一定早就已经改变了",
  },
  {
    id: "line-38",
    start: 152.979,
    end: 156.375,
    sections: [
      {
        start: 152.979,
        end: 154.299,
        words: [
          { text: "君", romaji: "ki mi" },
          { text: "に", romaji: "ni" },
        ],
      },
      { start: 154.299, end: 156.375, words: [{ text: "サヨナラ", romaji: "sa yo na ra" }], translation: "再见" },
    ],
    translation: "就此和你道别",
  },
  {
    id: "line-39",
    start: 156.567,
    end: 158.939,
    sections: [
      {
        start: 156.567,
        end: 157.07,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      {
        start: 157.07,
        end: 158.939,
        words: [
          { text: "君", romaji: "ki mi" },
          { text: "にとって", romaji: "ni to~tte" },
        ],
      },
    ],
    translation: "我曾希望自己",
  },
  {
    id: "line-40",
    start: 158.939,
    end: 160.83,
    sections: [
      {
        start: 158.939,
        end: 160.83,
        words: [
          { text: "誰か", romaji: "da re ka" },
          { text: "にとって", romaji: "ni to~tte" },
        ],
      },
    ],
    translation: "可以成为对你而言",
  },
  {
    id: "line-41",
    start: 160.83,
    end: 164.634,
    sections: [
      { start: 160.83, end: 161.674, words: [{ text: "明けない", romaji: "a ke na i" }], translation: "不亮的" },
      {
        start: 161.674,
        end: 162.519,
        words: [
          { text: "夜", romaji: "yo ru" },
          { text: "の", romaji: "no" },
        ],
      },
      { start: 162.519, end: 163.592, words: [{ text: "消えない", romaji: "ki e na i" }], translation: "不灭的" },
      {
        start: 163.592,
        end: 164.634,
        words: [
          { text: "星", romaji: "ho shi" },
          { text: "に", romaji: "ni" },
        ],
      },
    ],
    translation: "对他人而言",
  },
  {
    id: "line-42",
    start: 164.634,
    end: 166.387,
    sections: [{ start: 164.634, end: 166.387, words: [{ text: "なりたかった", romaji: "na ri ta ka tta" }] }],
    translation: "昏暗永夜之中永恒不灭的星辰",
  },
  {
    id: "line-43",
    start: 166.387,
    end: 168.178,
    sections: [{ start: 166.387, end: 168.178, words: [{ text: "なれなかった", romaji: "na re na ka tta" }] }],
    translation: "最终我还是没能做到",
  },
  {
    id: "line-44",
    start: 168.422,
    end: 172.483,
    sections: [
      {
        start: 168.422,
        end: 169.403,
        words: [
          { text: "僕ら", romaji: "bo ku ra", translation: "我们" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      { start: 169.403, end: 172.483, words: [{ text: "このまま", romaji: "ko no ma ma" }], translation: "就这样" },
    ],
    translation: "我们就这样迎来分别",
  },
  {
    id: "line-45",
    start: 172.639,
    end: 176.103,
    sections: [
      { start: 172.639, end: 172.987, words: [{ text: "あと", romaji: "a to" }] },
      {
        start: 172.987,
        end: 174.632,
        words: [
          { text: "少し", romaji: "su ko shi~", translation: "一点点" },
          { text: "だけ", romaji: "da ke", translation: "只、仅" },
        ],
      },
      {
        start: 174.632,
        end: 176.103,
        words: [
          { text: "の", romaji: "no" },
          { text: "勇気", romaji: "yu u ki" },
          { text: "で", romaji: "de" },
        ],
      },
    ],
    translation: "明明只需要一点点的勇气",
  },
  {
    id: "line-46",
    start: 176.103,
    end: 180.01,
    sections: [
      {
        start: 176.103,
        end: 178.055,
        words: [
          { text: "変", romaji: "ka" },
          { text: "えられた", romaji: "e ra re ta" },
        ],
        translation: "(能够)改变ed",
      },
      {
        start: 178.055,
        end: 179.207,
        words: [
          { text: "明日", romaji: "a shi ta" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
      { start: 179.207, end: 180.01, words: [{ text: "あった", romaji: "a tta" }] },
    ],
    translation: "就可以改变我们的明天了",
  },
  {
    id: "line-47",
    start: 180.175,
    end: 183.891,
    sections: [
      { start: 180.175, end: 181.083, words: [{ text: "それさえ", romaji: "so re sa e" }], translation: "连那个都" },
      {
        start: 181.083,
        end: 183.891,
        words: [
          { text: "気づ", romaji: "ki du", translation: "察觉" },
          { text: "けなかった", romaji: "ke na ka tsu ta", translation: "没能..." },
          { text: "んだ", romaji: "n da" },
        ],
      },
    ],
    translation: "我却连这一点都未能察觉",
  },
  {
    id: "line-48",
    start: 184.075,
    end: 187.854,
    sections: [
      {
        start: 184.075,
        end: 185.522,
        words: [
          { text: "そんな", romaji: "so n na" },
          { text: "日", romaji: "hi" },
          { text: "は", romaji: "ha(wa)" },
        ],
        translation: "那样的日子",
      },
      {
        start: 185.522,
        end: 187.854,
        words: [
          { text: "もう", romaji: "mo u(o)" },
          { text: "たくさんだ", romaji: "ta ku sa n da" },
        ],
        translation: "已经够了",
      },
    ],
    translation: "我已经厌倦了这样的日子",
  },
  {
    id: "line-49",
    start: 188.045,
    end: 191.744,
    sections: [
      { start: 188.045, end: 189.869, words: [{ text: "いつまでも", romaji: "i tsu ma de mo" }], translation: "永远，无论何时" },
      { start: 189.869, end: 190.449, words: [{ text: "なん", romaji: "na n" }] },
      { start: 190.449, end: 191.744, words: [{ text: "てないんだ", romaji: "te na i n da" }] },
    ],
    translation: "所谓的永远根本就不存在",
  },
  {
    id: "line-50",
    start: 191.957,
    end: 195.768,
    sections: [
      {
        start: 191.957,
        end: 193.802,
        words: [
          { text: "終", romaji: "o" },
          { text: "わりゆく", romaji: "o wa ri yu ku" },
        ],
        translation: "逐渐走向结束",
      },
      {
        start: 193.802,
        end: 195.768,
        words: [
          { text: "その", romaji: "so no" },
          { text: "前", romaji: "ma e" },
          { text: "に", romaji: "ni" },
        ],
        translation: "在那之前",
      },
    ],
    translation: "所以在一切走向终结之前",
  },
  {
    id: "line-51",
    start: 196.388,
    end: 199.672,
    sections: [
      { start: 196.388, end: 197.024, words: [{ text: "一歩", romaji: "i ppo" }] },
      {
        start: 197.024,
        end: 199.672,
        words: [
          { text: "踏", romaji: "hu" },
          { text: "み", romaji: "mi" },
          { text: "出", romaji: "da" },
          { text: "してみた", romaji: "shi te mi ta~", translation: "试着做" },
        ],
      },
    ],
    translation: "我会试着向前踏出那一步",
  },
  {
    id: "line-52",
    start: 199.904,
    end: 202.448,
    sections: [
      {
        start: 199.904,
        end: 202.448,
        words: [
          { text: "受", romaji: "u" },
          { text: "け", romaji: "ke" },
          { text: "入", romaji: "i" },
          { text: "れながら", romaji: "re na~ga~ra~" },
        ],
      },
    ],
    translation: "接受命运的安排",
  },
  {
    id: "line-53",
    start: 202.612,
    end: 206.864,
    sections: [
      {
        start: 202.612,
        end: 206.864,
        words: [
          { text: "祈り", romaji: "i no ri", translation: "祈祷" },
          { text: "ながら", romaji: "na ga ra", translation: "一边...一边" },
        ],
      },
    ],
    translation: "怀抱虔诚的祈祷",
  },
];

export const songSpiral = defineSongCourse(
  {
    id: "song-spiral",
    title: "spiral",
    description: "TV动画《无职转生Ⅱ ～到了异世界就拿出真本事～》片头曲",
    category: "song",
    badge: "歌曲 01",
  },
  {
    title: "spiral",
    artist: "LONGMAN",
    audioSrc: "audio/songs/spiral.mp3",
    lyrics: lyricDrafts,
  },
);
