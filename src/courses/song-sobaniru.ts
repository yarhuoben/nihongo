import { defineSongCourse } from "./_song-helpers";
import type { SongLyricDraft } from "@/lib/courses/types";

const lyricDrafts: SongLyricDraft[] = [
  {
    id: "line-1",
    start: 12.295,
    end: 14.668,
    sections: [
      {
        start: 12.295,
        end: 13.376,
        words: [{ text: "あなたのこと", romaji: "a na ta no ko to" }],
        translation: "你的事",
      },
      {
        start: 13.376,
        end: 14.668,
        words: [
          { text: "私", romaji: "wa ta shi", translation: "我" },
          { text: "は", romaji: "wa" },
          { text: "今でも", romaji: "ima demo", translation: "如今依然" },
        ],
        translation: "如今依然",
      },
    ],
    translation: "关于你的事 直到现在",
  },
  {
    id: "line-2",
    start: 14.847,
    end: 17.373,
    sections: [
      {
        start: 14.847,
        end: 17.373,
        words: [
          { text: "思い", romaji: "omoi", translation: "思念" },
          { text: "続けて", romaji: "tsu zu ke te", translation: "持续" },
          { text: "いる", romaji: "iru" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "我的思念还在延续",
  },
  {
    id: "line-3",
    start: 17.373,
    end: 20.268,
    sections: [
      {
        start: 17.373,
        end: 18.31,
        words: [
          { text: "いくら", romaji: "ikura", translation: "无论多少" },
          { text: "時", romaji: "toki", translation: "时间" },
        ],
        translation: "无论多少时间",
      },
      {
        start: 18.31,
        end: 19.074,
        words: [{ text: "流れて", romaji: "na ga re te" }],
        translation: "流逝",
      },
      {
        start: 19.074,
        end: 20.268,
        words: [{ text: "行こうと", romaji: "i kou to" }],
        translation: "即便离去",
      },
    ],
    translation: "不管时间如何地流逝",
  },
  {
    id: "line-4",
    start: 20.807,
    end: 22.153,
    sections: [
      {
        start: 20.807,
        end: 22.153,
        words: [{ text: "I'm" }, { text: "by" }, { text: "your" }, { text: "side" }, { text: "baby" }],
      },
    ],
    translation: "我永远",
  },
  {
    id: "line-5",
    start: 22.278,
    end: 23.682,
    sections: [
      {
        start: 22.278,
        end: 23.682,
        words: [{ text: "いつでも", romaji: "itsudemo" }],
      },
    ],
    translation: "都在你身边",
  },
  {
    id: "line-6",
    start: 23.886,
    end: 26.586,
    sections: [
      {
        start: 23.886,
        end: 26.586,
        words: [{ text: "So" }, { text: "どんなに", romaji: "donnani", translation: "多么" }, { text: "離れて", romaji: "ha na re te", translation: "离开" }, { text: "いようと", romaji: "i you to", translation: "即使" }],
      },
    ],
    translation: "不管我们相隔有多遥远",
  },
  {
    id: "line-7",
    start: 26.782,
    end: 29.709,
    sections: [
      {
        start: 26.782,
        end: 28.409,
        words: [
          { text: "心", romaji: "kokoro", translation: "心" },
          { text: "の", romaji: "no" },
          { text: "中", romaji: "naka", translation: "之中" },
          { text: "で", romaji: "de" },
          { text: "は", romaji: "wa" },
        ],
        translation: "在我心里",
      },
      {
        start: 28.409,
        end: 29.709,
        words: [{ text: "いつでも", romaji: "itsudemo" }],
        translation: "无论何时",
      },
    ],
    translation: "虽然在我心里无论何时",
  },
  {
    id: "line-8",
    start: 29.846,
    end: 32.688,
    sections: [
      {
        start: 29.846,
        end: 31.35,
        words: [
          { text: "一緒に", romaji: "is sho ni", translation: "一起" },
          { text: "いる", romaji: "iru" },
          { text: "けど", romaji: "kedo", translation: "但是" },
        ],
        translation: "虽然在一起",
      },
      {
        start: 31.35,
        end: 32.688,
        words: [
          { text: "寂しい", romaji: "sa bi shii", translation: "寂寞" },
          { text: "んだ", romaji: "nda" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "但仍寂寞",
      },
    ],
    translation: "都与你同在但仍会寂寞",
  },
  {
    id: "line-9",
    start: 32.837,
    end: 33.666,
    sections: [
      {
        start: 32.837,
        end: 33.666,
        words: [{ text: "So" }, { text: "baby" }, { text: "please" }],
      },
    ],
    translation: "所以亲爱的",
  },
  {
    id: "line-10",
    start: 33.805,
    end: 35.624,
    sections: [
      {
        start: 33.805,
        end: 35.624,
        words: [{ text: "ただ", romaji: "tada", translation: "只是" }, { text: "hurry" }, { text: "back" }, { text: "home" }],
      },
    ],
    translation: "拜托你快回家",
  },
  {
    id: "line-11",
    start: 35.861,
    end: 36.763,
    sections: [
      {
        start: 35.861,
        end: 36.763,
        words: [{ text: "Baby" }, { text: "boy" }],
      },
    ],
  },
  {
    id: "line-12",
    start: 36.949,
    end: 39.643,
    sections: [
      {
        start: 36.949,
        end: 37.658,
        words: [
          { text: "あたし", romaji: "atashi", translation: "我" },
          { text: "は", romaji: "wa" },
        ],
        translation: "我在",
      },
      {
        start: 37.658,
        end: 39.643,
        words: [
          { text: "ここ", romaji: "koko", translation: "这里" },
          { text: "に", romaji: "ni" },
          { text: "いる", romaji: "iru" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "在这里",
      },
    ],
    translation: "我就在这里",
  },
  {
    id: "line-13",
    start: 39.853,
    end: 42.657,
    sections: [
      {
        start: 39.853,
        end: 41.198,
        words: [
          { text: "どこも", romaji: "doko mo", translation: "哪里也" },
          { text: "いかずに", romaji: "i ka zu ni", translation: "不去" },
        ],
        translation: "哪里都不去",
      },
      {
        start: 41.198,
        end: 42.657,
        words: [
          { text: "待ってる", romaji: "matte ru", translation: "等待" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "一直等待",
      },
    ],
    translation: "等候在此哪都不去",
  },
  {
    id: "line-14",
    start: 42.886,
    end: 44.344,
    sections: [
      {
        start: 42.886,
        end: 44.344,
        words: [{ text: "You" }, { text: "know" }, { text: "dat" }, { text: "I" }, { text: "love" }, { text: "you" }],
      },
    ],
    translation: "你知道我爱你",
  },
  {
    id: "line-15",
    start: 44.485,
    end: 45.776,
    sections: [
      {
        start: 44.485,
        end: 45.776,
        words: [{ text: "だからこそ", romaji: "dakara koso" }],
      },
    ],
    translation: "所以",
  },
  {
    id: "line-16",
    start: 45.973,
    end: 48.666,
    sections: [
      {
        start: 45.973,
        end: 47.535,
        words: [
          { text: "心配", romaji: "shin pai", translation: "担心" },
          { text: "しなくて", romaji: "shi na ku te", translation: "不必" },
        ],
        translation: "不必担心",
      },
      {
        start: 47.535,
        end: 48.666,
        words: [
          { text: "いい", romaji: "ii", translation: "好" },
          { text: "んだ", romaji: "nda" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "没关系",
      },
    ],
    translation: "你不必担心",
  },
  {
    id: "line-17",
    start: 48.989,
    end: 51.612,
    sections: [
      {
        start: 48.989,
        end: 49.769,
        words: [{ text: "どんなに", romaji: "donnani" }],
        translation: "无论多么",
      },
      {
        start: 49.769,
        end: 51.612,
        words: [
          { text: "遠く", romaji: "tooku", translation: "远方" },
          { text: "に", romaji: "ni" },
          { text: "いて", romaji: "ite", translation: "在" },
          { text: "も", romaji: "mo" },
        ],
        translation: "相隔多远",
      },
    ],
    translation: "无论相隔有多遥远",
  },
  {
    id: "line-18",
    start: 51.83,
    end: 54.692,
    sections: [
      {
        start: 51.83,
        end: 53.207,
        words: [
          { text: "変わらない", romaji: "kawaranai", translation: "不变" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "不会改变",
      },
      {
        start: 53.207,
        end: 54.692,
        words: [
          { text: "この", romaji: "kono", translation: "这个" },
          { text: "心", romaji: "kokoro", translation: "心" },
        ],
        translation: "这份心",
      },
    ],
    translation: "这颗心都不会因此改变",
  },
  {
    id: "line-19",
    start: 55.029,
    end: 57.906,
    sections: [
      {
        start: 55.029,
        end: 56.208,
        words: [
          { text: "言いたい", romaji: "i i ta i", translation: "想说" },
          { text: "事", romaji: "koto", translation: "事" },
        ],
        translation: "想说的话",
      },
      {
        start: 56.208,
        end: 57.906,
        words: [
          { text: "わかる", romaji: "wakaru", translation: "明白" },
          { text: "でしょ", romaji: "desho", translation: "吧" },
        ],
        translation: "你明白吧",
      },
    ],
    translation: "你知道我想说的话吧",
  },
  {
    id: "line-20",
    start: 58.045,
    end: 61.243,
    sections: [
      {
        start: 58.045,
        end: 59.119,
        words: [{ text: "あなたのこと", romaji: "a na ta no ko to" }],
        translation: "你的事",
      },
      {
        start: 59.119,
        end: 61.243,
        words: [
          { text: "待ってる", romaji: "matte ru", translation: "等待" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "一直等着",
      },
    ],
    translation: "我一直都在等着你",
  },
  {
    id: "line-21",
    start: 61.349,
    end: 64.047,
    sections: [
      {
        start: 61.349,
        end: 62.065,
        words: [
          { text: "んな", romaji: "nna", translation: "那样" },
          { text: "こと", romaji: "koto", translation: "事" },
          { text: "より", romaji: "yori", translation: "比起" },
        ],
        translation: "比起那些",
      },
      {
        start: 62.065,
        end: 63.066,
        words: [
          { text: "お前", romaji: "omae", translation: "你" },
          { text: "の", romaji: "no" },
          { text: "方", romaji: "hou", translation: "那边" },
          { text: "は", romaji: "wa" },
        ],
        translation: "你那边",
      },
      {
        start: 63.066,
        end: 64.047,
        words: [
          { text: "元気", romaji: "genki", translation: "健康" },
          { text: "か", romaji: "ka", translation: "吗" },
        ],
        translation: "还好吗",
      },
    ],
    translation: "最让我牵挂的你现在还好吗",
  },
  {
    id: "line-22",
    start: 64.253,
    end: 66.557,
    sections: [
      {
        start: 64.253,
        end: 64.955,
        words: [{ text: "ちゃんと", romaji: "chanto" }],
        translation: "好好地",
      },
      {
        start: 64.955,
        end: 66.557,
        words: [
          { text: "飯", romaji: "meshi", translation: "饭" },
          { text: "食ってる", romaji: "kutte ru", translation: "吃着" },
          { text: "か", romaji: "ka", translation: "吗" },
        ],
        translation: "吃饭了吗",
      },
    ],
    translation: "有好好地吃饭吗",
  },
  {
    id: "line-23",
    start: 66.701,
    end: 67.688,
    sections: [
      {
        start: 66.701,
        end: 67.688,
        words: [{ text: "ちくしょう", romaji: "chikushou" }],
      },
    ],
    translation: "可恶",
  },
  {
    id: "line-24",
    start: 67.814,
    end: 69.237,
    sections: [
      {
        start: 67.814,
        end: 68.314,
        words: [{ text: "やっぱ", romaji: "yappa" }],
        translation: "果然",
      },
      {
        start: 68.314,
        end: 69.237,
        words: [
          { text: "言え", romaji: "ie", translation: "说" },
          { text: "ねぇ", romaji: "nee", translation: "呐" },
          { text: "や", romaji: "ya" },
        ],
        translation: "还是说不出",
      },
    ],
    translation: "果然还是说不出口",
  },
  {
    id: "line-25",
    start: 69.367,
    end: 71.634,
    sections: [
      {
        start: 69.367,
        end: 70.049,
        words: [
          { text: "また", romaji: "mata", translation: "再次" },
          { text: "今度", romaji: "kondo", translation: "下次" },
        ],
        translation: "下次再",
      },
      {
        start: 70.049,
        end: 70.662,
        words: [
          { text: "送る", romaji: "okuru", translation: "寄送" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "寄给你",
      },
      {
        start: 70.662,
        end: 71.634,
        words: [
          { text: "俺", romaji: "ore", translation: "我" },
          { text: "から", romaji: "kara", translation: "从" },
          { text: "の", romaji: "no" },
        ],
        translation: "来自我",
      },
    ],
    translation: "给你的信",
  },
  {
    id: "line-26",
    start: 71.765,
    end: 72.332,
    sections: [
      {
        start: 71.765,
        end: 72.332,
        words: [{ text: "Letter" }],
      },
    ],
    translation: "还是下次再寄吧",
  },
  {
    id: "line-27",
    start: 72.477,
    end: 74.482,
    sections: [
      {
        start: 72.477,
        end: 74.482,
        words: [{ text: "過ぎ去った", romaji: "su gi sa tta" }],
      },
    ],
    translation: "逝去的时光",
  },
  {
    id: "line-28",
    start: 74.677,
    end: 77.492,
    sections: [
      {
        start: 74.677,
        end: 75.253,
        words: [
          { text: "時", romaji: "toki", translation: "时间" },
          { text: "は", romaji: "wa" },
        ],
        translation: "时间",
      },
      {
        start: 75.253,
        end: 77.492,
        words: [
          { text: "戻せない", romaji: "mo do se na i", translation: "无法倒流" },
          { text: "けれど", romaji: "keredo", translation: "虽然" },
        ],
        translation: "虽然无法倒流",
      },
    ],
    translation: "一去不复返",
  },
  {
    id: "line-29",
    start: 77.853,
    end: 80.517,
    sections: [
      {
        start: 77.853,
        end: 80.517,
        words: [
          { text: "近く", romaji: "chikaku", translation: "附近" },
          { text: "に", romaji: "ni" },
          { text: "いて", romaji: "ite", translation: "在" },
          { text: "くれた", romaji: "kureta", translation: "曾给予" },
        ],
      },
    ],
    translation: "曾经近在咫尺的你",
  },
  {
    id: "line-30",
    start: 80.709,
    end: 83.431,
    sections: [
      {
        start: 80.709,
        end: 83.431,
        words: [
          { text: "君", romaji: "kimi", translation: "你" },
          { text: "が", romaji: "ga" },
          { text: "恋しい", romaji: "koishii", translation: "想念" },
          { text: "の", romaji: "no" },
        ],
      },
    ],
    translation: "我好想你",
  },
  {
    id: "line-31",
    start: 83.853,
    end: 86.285,
    sections: [
      {
        start: 83.853,
        end: 84.394,
        words: [{ text: "だけど", romaji: "dakedo" }],
        translation: "但是",
      },
      {
        start: 84.394,
        end: 86.285,
        words: [
          { text: "あなた", romaji: "anata", translation: "你" },
          { text: "と", romaji: "to" },
          { text: "の", romaji: "no" },
        ],
        translation: "与你之间",
      },
    ],
    translation: "然而和你的距离",
  },
  {
    id: "line-32",
    start: 86.501,
    end: 89.58,
    sections: [
      {
        start: 86.501,
        end: 87.154,
        words: [
          { text: "距離", romaji: "kyori", translation: "距离" },
          { text: "が", romaji: "ga" },
        ],
        translation: "距离",
      },
      {
        start: 87.154,
        end: 89.58,
        words: [
          { text: "遠く", romaji: "tooku", translation: "远方" },
          { text: "なる", romaji: "naru", translation: "变得" },
          { text: "程", romaji: "hodo", translation: "越" },
          { text: "に", romaji: "ni" },
        ],
        translation: "越来越远",
      },
    ],
    translation: "已渐遥远",
  },
  {
    id: "line-33",
    start: 89.853,
    end: 92.453,
    sections: [
      {
        start: 89.853,
        end: 92.453,
        words: [
          { text: "忙しく", romaji: "isogashiku", translation: "忙碌地" },
          { text: "みせて", romaji: "misete", translation: "假装" },
          { text: "いた", romaji: "ita", translation: "过去" },
        ],
      },
    ],
    translation: "装作自己很忙的样子",
  },
  {
    id: "line-34",
    start: 92.663,
    end: 95.645,
    sections: [
      {
        start: 92.663,
        end: 93.266,
        words: [{ text: "あたし", romaji: "atashi" }],
        translation: "我",
      },
      {
        start: 93.266,
        end: 95.645,
        words: [
          { text: "逃げてた", romaji: "ni ge te ta", translation: "逃避" },
          { text: "の", romaji: "no" },
        ],
        translation: "选择了逃避",
      },
    ],
    translation: "我开始选择逃避",
  },
  {
    id: "line-35",
    start: 95.853,
    end: 97.901,
    sections: [
      {
        start: 95.853,
        end: 96.402,
        words: [{ text: "だけど", romaji: "dakedo" }],
        translation: "但是",
      },
      {
        start: 96.402,
        end: 97.901,
        words: [
          { text: "目", romaji: "me", translation: "眼睛" },
          { text: "を", romaji: "wo" },
          { text: "閉じる", romaji: "to ji ru", translation: "闭上" },
          { text: "時", romaji: "toki", translation: "时间" },
        ],
        translation: "闭上眼睛时",
      },
    ],
    translation: "但是闭上眼睛的时候",
  },
  {
    id: "line-36",
    start: 98.037,
    end: 99.406,
    sections: [
      {
        start: 98.037,
        end: 99.406,
        words: [
          { text: "眠ろう", romaji: "nemurou", translation: "睡觉" },
          { text: "とする", romaji: "to su ru", translation: "将要" },
          { text: "時", romaji: "toki", translation: "时间" },
        ],
      },
    ],
    translation: "睡觉的时候",
  },
  {
    id: "line-37",
    start: 99.533,
    end: 101.039,
    sections: [
      {
        start: 99.533,
        end: 101.039,
        words: [
          { text: "逃げ", romaji: "nige", translation: "逃" },
          { text: "きれない", romaji: "ki re na i", translation: "无法" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "总是摆脱不掉",
  },
  {
    id: "line-38",
    start: 101.141,
    end: 102.992,
    sections: [
      {
        start: 101.141,
        end: 102.992,
        words: [
          { text: "あなた", romaji: "anata", translation: "你" },
          { text: "の", romaji: "no" },
          { text: "事", romaji: "koto", translation: "事" },
        ],
      },
    ],
    translation: "你的身影",
  },
  {
    id: "line-39",
    start: 103.245,
    end: 104.799,
    sections: [
      {
        start: 103.245,
        end: 104.799,
        words: [{ text: "思い出しては", romaji: "o mo i da shi te wa" }],
      },
    ],
    translation: "每当想起这些",
  },
  {
    id: "line-40",
    start: 104.896,
    end: 107.694,
    sections: [
      {
        start: 104.896,
        end: 105.315,
        words: [{ text: "一人", romaji: "hitori" }],
        translation: "一人",
      },
      {
        start: 105.315,
        end: 107.694,
        words: [
          { text: "泣いてた", romaji: "na i te ta", translation: "哭着" },
          { text: "の", romaji: "no" },
        ],
        translation: "独自流泪",
      },
    ],
    translation: "只有一人独自流泪",
  },
  {
    id: "line-41",
    start: 107.965,
    end: 110.698,
    sections: [
      {
        start: 107.965,
        end: 109.319,
        words: [{ text: "あなたのこと", romaji: "a na ta no ko to" }],
        translation: "你的事",
      },
      {
        start: 109.319,
        end: 110.698,
        words: [
          { text: "私", romaji: "wa ta shi", translation: "我" },
          { text: "は", romaji: "wa" },
          { text: "今でも", romaji: "ima demo", translation: "如今依然" },
        ],
        translation: "如今依然",
      },
    ],
    translation: "关于你的事 直到现在",
  },
  {
    id: "line-42",
    start: 110.83,
    end: 113.374,
    sections: [
      {
        start: 110.83,
        end: 113.374,
        words: [
          { text: "思い", romaji: "omoi", translation: "思念" },
          { text: "続けて", romaji: "tsu zu ke te", translation: "持续" },
          { text: "いる", romaji: "iru" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "我的思念还在延续",
  },
  {
    id: "line-43",
    start: 113.374,
    end: 116.232,
    sections: [
      {
        start: 113.374,
        end: 114.332,
        words: [
          { text: "いくら", romaji: "ikura", translation: "无论多少" },
          { text: "時", romaji: "toki", translation: "时间" },
        ],
        translation: "无论多少时间",
      },
      {
        start: 114.332,
        end: 115.031,
        words: [{ text: "流れて", romaji: "na ga re te" }],
        translation: "流逝",
      },
      {
        start: 115.031,
        end: 116.232,
        words: [{ text: "行こうと", romaji: "i kou to" }],
        translation: "即便离去",
      },
    ],
    translation: "不管时间如何地流逝",
  },
  {
    id: "line-44",
    start: 116.798,
    end: 118.16,
    sections: [
      {
        start: 116.798,
        end: 118.16,
        words: [{ text: "I'm" }, { text: "by" }, { text: "your" }, { text: "side" }, { text: "baby" }],
      },
    ],
    translation: "我永远",
  },
  {
    id: "line-45",
    start: 118.269,
    end: 119.673,
    sections: [
      {
        start: 118.269,
        end: 119.673,
        words: [{ text: "いつでも", romaji: "itsudemo" }],
      },
    ],
    translation: "都在你身边",
  },
  {
    id: "line-46",
    start: 119.895,
    end: 122.649,
    sections: [
      {
        start: 119.895,
        end: 122.649,
        words: [{ text: "So" }, { text: "どんなに", romaji: "donnani", translation: "多么" }, { text: "離れて", romaji: "ha na re te", translation: "离开" }, { text: "いようと", romaji: "i you to", translation: "即使" }],
      },
    ],
    translation: "不管我们相隔有多遥远",
  },
  {
    id: "line-47",
    start: 122.837,
    end: 125.644,
    sections: [
      {
        start: 122.837,
        end: 124.391,
        words: [
          { text: "心", romaji: "kokoro", translation: "心" },
          { text: "の", romaji: "no" },
          { text: "中", romaji: "naka", translation: "之中" },
          { text: "で", romaji: "de" },
          { text: "は", romaji: "wa" },
        ],
        translation: "在我心里",
      },
      {
        start: 124.391,
        end: 125.644,
        words: [{ text: "いつでも", romaji: "itsudemo" }],
        translation: "无论何时",
      },
    ],
    translation: "虽然在我心里无论何时",
  },
  {
    id: "line-48",
    start: 125.804,
    end: 127.317,
    sections: [
      {
        start: 125.804,
        end: 127.317,
        words: [
          { text: "一緒に", romaji: "is sho ni", translation: "一起" },
          { text: "いる", romaji: "iru" },
          { text: "けど", romaji: "kedo", translation: "但是" },
        ],
      },
    ],
    translation: "都与你同在",
  },
  {
    id: "line-49",
    start: 127.472,
    end: 128.631,
    sections: [
      {
        start: 127.472,
        end: 128.631,
        words: [
          { text: "寂しい", romaji: "sa bi shii", translation: "寂寞" },
          { text: "んだ", romaji: "nda" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "但仍会寂寞",
  },
  {
    id: "line-50",
    start: 128.782,
    end: 129.586,
    sections: [
      {
        start: 128.782,
        end: 129.586,
        words: [{ text: "So" }, { text: "baby" }, { text: "please" }],
      },
    ],
    translation: "所以亲爱的",
  },
  {
    id: "line-51",
    start: 129.725,
    end: 131.76,
    sections: [
      {
        start: 129.725,
        end: 131.76,
        words: [{ text: "ただ", romaji: "tada", translation: "只是" }, { text: "hurry" }, { text: "back" }, { text: "home" }],
      },
    ],
    translation: "拜托你快回家",
  },
  {
    id: "line-52",
    start: 131.868,
    end: 132.827,
    sections: [
      {
        start: 131.868,
        end: 132.827,
        words: [{ text: "Baby" }, { text: "boy" }],
      },
    ],
  },
  {
    id: "line-53",
    start: 132.948,
    end: 135.675,
    sections: [
      {
        start: 132.948,
        end: 133.665,
        words: [
          { text: "あたし", romaji: "atashi", translation: "我" },
          { text: "は", romaji: "wa" },
        ],
        translation: "我在",
      },
      {
        start: 133.665,
        end: 135.675,
        words: [
          { text: "ここ", romaji: "koko", translation: "这里" },
          { text: "に", romaji: "ni" },
          { text: "いる", romaji: "iru" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "在这里",
      },
    ],
    translation: "我就在这里",
  },
  {
    id: "line-54",
    start: 135.83,
    end: 138.64,
    sections: [
      {
        start: 135.83,
        end: 137.149,
        words: [
          { text: "どこも", romaji: "doko mo", translation: "哪里也" },
          { text: "いかずに", romaji: "i ka zu ni", translation: "不去" },
        ],
        translation: "哪里都不去",
      },
      {
        start: 137.149,
        end: 138.64,
        words: [
          { text: "待ってる", romaji: "matte ru", translation: "等待" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "一直等待",
      },
    ],
    translation: "等候在此哪都不去",
  },
  {
    id: "line-55",
    start: 138.813,
    end: 140.264,
    sections: [
      {
        start: 138.813,
        end: 140.264,
        words: [{ text: "You" }, { text: "know" }, { text: "dat" }, { text: "I" }, { text: "love" }, { text: "you" }],
      },
    ],
    translation: "你知道我爱你",
  },
  {
    id: "line-56",
    start: 140.38,
    end: 141.727,
    sections: [
      {
        start: 140.38,
        end: 141.727,
        words: [{ text: "だからこそ", romaji: "dakara koso" }],
      },
    ],
    translation: "所以",
  },
  {
    id: "line-57",
    start: 141.877,
    end: 144.665,
    sections: [
      {
        start: 141.877,
        end: 143.654,
        words: [
          { text: "心配", romaji: "shin pai", translation: "担心" },
          { text: "しなくて", romaji: "shi na ku te", translation: "不必" },
        ],
        translation: "不必担心",
      },
      {
        start: 143.654,
        end: 144.665,
        words: [
          { text: "いい", romaji: "ii", translation: "好" },
          { text: "んだ", romaji: "nda" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "没关系",
      },
    ],
    translation: "你不必担心",
  },
  {
    id: "line-58",
    start: 144.852,
    end: 147.611,
    sections: [
      {
        start: 144.852,
        end: 145.705,
        words: [{ text: "どんなに", romaji: "donnani" }],
        translation: "无论多么",
      },
      {
        start: 145.705,
        end: 147.611,
        words: [
          { text: "遠く", romaji: "tooku", translation: "远方" },
          { text: "に", romaji: "ni" },
          { text: "いて", romaji: "ite", translation: "在" },
          { text: "も", romaji: "mo" },
        ],
        translation: "相隔多远",
      },
    ],
    translation: "无论相隔有多遥远",
  },
  {
    id: "line-59",
    start: 147.805,
    end: 150.612,
    sections: [
      {
        start: 147.805,
        end: 149.183,
        words: [
          { text: "変わらない", romaji: "kawaranai", translation: "不变" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "不会改变",
      },
      {
        start: 149.183,
        end: 150.612,
        words: [
          { text: "この", romaji: "kono", translation: "这个" },
          { text: "心", romaji: "kokoro", translation: "心" },
        ],
        translation: "这份心",
      },
    ],
    translation: "这颗心都不会因此改变",
  },
  {
    id: "line-60",
    start: 150.853,
    end: 153.802,
    sections: [
      {
        start: 150.853,
        end: 152.127,
        words: [
          { text: "言いたい", romaji: "i i ta i", translation: "想说" },
          { text: "事", romaji: "koto", translation: "事" },
        ],
        translation: "想说的话",
      },
      {
        start: 152.127,
        end: 153.802,
        words: [
          { text: "わかる", romaji: "wakaru", translation: "明白" },
          { text: "でしょ", romaji: "desho", translation: "吧" },
        ],
        translation: "你明白吧",
      },
    ],
    translation: "你知道我想说的话吧",
  },
  {
    id: "line-61",
    start: 153.948,
    end: 156.761,
    sections: [
      {
        start: 153.948,
        end: 155.04,
        words: [{ text: "あなたのこと", romaji: "a na ta no ko to" }],
        translation: "你的事",
      },
      {
        start: 155.04,
        end: 156.761,
        words: [
          { text: "待ってる", romaji: "matte ru", translation: "等待" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "一直等着",
      },
    ],
    translation: "我一直都在等着你",
  },
  {
    id: "line-62",
    start: 157.357,
    end: 159.401,
    sections: [
      {
        start: 157.357,
        end: 158.224,
        words: [
          { text: "不器用", romaji: "bu ki you", translation: "笨拙" },
          { text: "な", romaji: "na" },
          { text: "俺", romaji: "ore", translation: "我" },
        ],
        translation: "笨拙的我",
      },
      {
        start: 158.224,
        end: 159.401,
        words: [
          { text: "遠く", romaji: "tooku", translation: "远方" },
          { text: "に", romaji: "ni" },
          { text: "いる", romaji: "iru" },
          { text: "君", romaji: "kimi", translation: "你" },
        ],
        translation: "远处的你",
      },
    ],
    translation: "不争气的我在远处的你",
  },
  {
    id: "line-63",
    start: 159.532,
    end: 162.43,
    sections: [
      {
        start: 159.532,
        end: 160.781,
        words: [
          { text: "伝えたい", romaji: "tsu ta e ta i", translation: "想传达" },
          { text: "気持ち", romaji: "ki mo chi", translation: "心情" },
        ],
        translation: "想传达的心情",
      },
      {
        start: 160.781,
        end: 161.546,
        words: [{ text: "そのまま", romaji: "sono mama" }],
        translation: "就那样",
      },
      {
        start: 161.546,
        end: 162.43,
        words: [{ text: "言えずに", romaji: "i e zu ni" }],
        translation: "没能说出口",
      },
    ],
    translation: "想表达的心情还没有说出口",
  },
  {
    id: "line-64",
    start: 162.572,
    end: 164.341,
    sections: [
      {
        start: 162.572,
        end: 162.93,
        words: [
          { text: "君", romaji: "kimi", translation: "你" },
          { text: "は", romaji: "wa" },
        ],
        translation: "你",
      },
      {
        start: 162.93,
        end: 164.341,
        words: [{ text: "行っちまった", romaji: "icchi matta" }],
        translation: "已经离去",
      },
    ],
    translation: "你就已经离去",
  },
  {
    id: "line-65",
    start: 164.525,
    end: 168.214,
    sections: [
      {
        start: 164.525,
        end: 165.379,
        words: [
          { text: "今", romaji: "ima", translation: "现在" },
          { text: "じゃ", romaji: "ja", translation: "那么" },
        ],
        translation: "如今",
      },
      {
        start: 165.379,
        end: 166.692,
        words: [
          { text: "残された", romaji: "no ko sa re ta", translation: "留下的" },
          { text: "君", romaji: "kimi", translation: "你" },
          { text: "は", romaji: "wa" },
        ],
        translation: "留下的你",
      },
      {
        start: 166.692,
        end: 168.214,
        words: [
          { text: "アルバム", romaji: "arubamu", translation: "相册" },
          { text: "の", romaji: "no" },
          { text: "中", romaji: "naka", translation: "之中" },
        ],
        translation: "在相册中",
      },
    ],
    translation: "现在留下的也只有在影集中的你",
  },
  {
    id: "line-66",
    start: 168.349,
    end: 170.342,
    sections: [
      {
        start: 168.349,
        end: 170.342,
        words: [
          { text: "アルバム", romaji: "arubamu", translation: "相册" },
          { text: "の", romaji: "no" },
          { text: "中", romaji: "naka", translation: "之中" },
        ],
      },
    ],
    translation: "在影集里面",
  },
  {
    id: "line-67",
    start: 170.549,
    end: 173.285,
    sections: [
      {
        start: 170.549,
        end: 173.285,
        words: [
          { text: "納めた", romaji: "o sa me ta", translation: "收纳" },
          { text: "思い出", romaji: "o mo i de", translation: "回忆" },
          { text: "の", romaji: "no" },
        ],
      },
    ],
    translation: "整理着我和你的回忆",
  },
  {
    id: "line-68",
    start: 173.483,
    end: 176.488,
    sections: [
      {
        start: 173.483,
        end: 174.263,
        words: [
          { text: "日々", romaji: "hibi", translation: "每天" },
          { text: "より", romaji: "yori", translation: "比起" },
        ],
        translation: "比起每天",
      },
      {
        start: 174.263,
        end: 176.488,
        words: [
          { text: "何げない", romaji: "na ge na i", translation: "不经意" },
          { text: "一時", romaji: "i chi ji", translation: "瞬间" },
          { text: "が", romaji: "ga" },
        ],
        translation: "不经意的瞬间",
      },
    ],
    translation: "往昔不起眼的每时每刻",
  },
  {
    id: "line-69",
    start: 176.691,
    end: 179.476,
    sections: [
      {
        start: 176.691,
        end: 177.28,
        words: [
          { text: "今", romaji: "ima", translation: "现在" },
          { text: "じゃ", romaji: "ja", translation: "那么" },
        ],
        translation: "如今",
      },
      {
        start: 177.28,
        end: 179.476,
        words: [
          { text: "恋しい", romaji: "koishii", translation: "想念" },
          { text: "の", romaji: "no" },
        ],
        translation: "令人怀念",
      },
    ],
    translation: "现在想来都弥足珍贵",
  },
  {
    id: "line-70",
    start: 179.884,
    end: 180.368,
    sections: [
      {
        start: 179.884,
        end: 180.368,
        words: [{ text: "And" }, { text: "now" }],
      },
    ],
    translation: "现在",
  },
  {
    id: "line-71",
    start: 180.467,
    end: 182.093,
    sections: [
      {
        start: 180.467,
        end: 182.093,
        words: [
          { text: "あなた", romaji: "anata", translation: "你" },
          { text: "から", romaji: "kara", translation: "从" },
          { text: "の", romaji: "no" },
        ],
      },
    ],
    translation: "我继续等着",
  },
  {
    id: "line-72",
    start: 182.41,
    end: 185.465,
    sections: [
      {
        start: 182.41,
        end: 185.465,
        words: [
          { text: "電話", romaji: "denwa", translation: "电话" },
          { text: "待ち", romaji: "machi", translation: "等待" },
          { text: "続けて", romaji: "tsu zu ke te", translation: "持续" },
          { text: "いた", romaji: "ita", translation: "过去" },
        ],
      },
    ],
    translation: "你的电话",
  },
  {
    id: "line-73",
    start: 185.907,
    end: 188.537,
    sections: [
      {
        start: 185.907,
        end: 188.537,
        words: [
          { text: "携帯", romaji: "keitai", translation: "手机" },
          { text: "にぎりしめ", romaji: "nigiri shime", translation: "紧握" },
          { text: "ながら", romaji: "nagara", translation: "一边" },
        ],
      },
    ],
    translation: "紧握着手机",
  },
  {
    id: "line-74",
    start: 188.739,
    end: 191.176,
    sections: [
      {
        start: 188.739,
        end: 191.176,
        words: [
          { text: "眠り", romaji: "nemuri", translation: "睡眠" },
          { text: "に", romaji: "ni" },
          { text: "ついた", romaji: "tsuita", translation: "陷入" },
        ],
      },
    ],
    translation: "陪我入眠",
  },
  {
    id: "line-75",
    start: 191.315,
    end: 192.85,
    sections: [
      {
        start: 191.315,
        end: 192.85,
        words: [
          { text: "抱きしめて", romaji: "daki shimete", translation: "抱紧" },
          { text: "やりたい", romaji: "yaritai", translation: "想做" },
        ],
      },
    ],
    translation: "好想抱紧你",
  },
  {
    id: "line-76",
    start: 192.923,
    end: 194.259,
    sections: [
      {
        start: 192.923,
        end: 194.259,
        words: [
          { text: "どこも", romaji: "doko mo", translation: "哪里也" },
          { text: "行かない", romaji: "ikanai", translation: "不去" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "哪儿都不去",
  },
  {
    id: "line-77",
    start: 194.339,
    end: 195.483,
    sections: [
      {
        start: 194.339,
        end: 195.483,
        words: [
          { text: "ここ", romaji: "koko", translation: "这里" },
          { text: "に", romaji: "ni" },
          { text: "いる", romaji: "iru" },
          { text: "けれど", romaji: "keredo", translation: "虽然" },
        ],
      },
    ],
    translation: "一直在此守候",
  },
  {
    id: "line-78",
    start: 195.651,
    end: 196.924,
    sections: [
      {
        start: 195.651,
        end: 196.924,
        words: [
          { text: "見つめ", romaji: "mitsume", translation: "凝视" },
          { text: "合いたい", romaji: "a i ta i", translation: "想互相" },
        ],
      },
    ],
    translation: "只想凝视着",
  },
  {
    id: "line-79",
    start: 197.059,
    end: 199.012,
    sections: [
      {
        start: 197.059,
        end: 199.012,
        words: [
          { text: "あなた", romaji: "anata", translation: "你" },
          { text: "の", romaji: "no" },
          { text: "その", romaji: "sono", translation: "那个" },
          { text: "瞳", romaji: "hitomi", translation: "眼睛" },
        ],
      },
    ],
    translation: "你的眼睛",
  },
  {
    id: "line-80",
    start: 199.186,
    end: 200.665,
    sections: [
      {
        start: 199.186,
        end: 200.665,
        words: [
          { text: "ねぇ", romaji: "nee", translation: "呐" },
          { text: "わかる", romaji: "wakaru", translation: "明白" },
          { text: "でしょ", romaji: "desho", translation: "吧" },
        ],
      },
    ],
    translation: "你明白的吧",
  },
  {
    id: "line-81",
    start: 200.753,
    end: 203.58,
    sections: [
      {
        start: 200.753,
        end: 203.58,
        words: [
          { text: "あたし", romaji: "atashi", translation: "我" },
          { text: "待ってる", romaji: "matte ru", translation: "等待" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "我在等着你",
  },
  {
    id: "line-82",
    start: 215.881,
    end: 216.736,
    sections: [
      {
        start: 215.881,
        end: 216.736,
        words: [{ text: "Baby" }, { text: "boy" }],
      },
    ],
  },
  {
    id: "line-83",
    start: 216.874,
    end: 219.584,
    sections: [
      {
        start: 216.874,
        end: 217.566,
        words: [
          { text: "あたし", romaji: "atashi", translation: "我" },
          { text: "は", romaji: "wa" },
        ],
        translation: "我在",
      },
      {
        start: 217.566,
        end: 219.584,
        words: [
          { text: "ここ", romaji: "koko", translation: "这里" },
          { text: "に", romaji: "ni" },
          { text: "いる", romaji: "iru" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "在这里",
      },
    ],
    translation: "我就在这里",
  },
  {
    id: "line-84",
    start: 219.81,
    end: 222.589,
    sections: [
      {
        start: 219.81,
        end: 221.019,
        words: [
          { text: "どこも", romaji: "doko mo", translation: "哪里也" },
          { text: "いかずに", romaji: "i ka zu ni", translation: "不去" },
        ],
        translation: "哪里都不去",
      },
      {
        start: 221.019,
        end: 222.589,
        words: [
          { text: "待ってる", romaji: "matte ru", translation: "等待" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "一直等待",
      },
    ],
    translation: "等候在此哪都不去",
  },
  {
    id: "line-85",
    start: 222.818,
    end: 224.244,
    sections: [
      {
        start: 222.818,
        end: 224.244,
        words: [{ text: "You" }, { text: "know" }, { text: "dat" }, { text: "I" }, { text: "love" }, { text: "you" }],
      },
    ],
    translation: "你知道我爱你",
  },
  {
    id: "line-86",
    start: 224.537,
    end: 225.684,
    sections: [
      {
        start: 224.537,
        end: 225.684,
        words: [{ text: "だからこそ", romaji: "dakara koso" }],
      },
    ],
    translation: "所以",
  },
  {
    id: "line-87",
    start: 225.897,
    end: 228.646,
    sections: [
      {
        start: 225.897,
        end: 227.475,
        words: [
          { text: "心配", romaji: "shin pai", translation: "担心" },
          { text: "しなくて", romaji: "shi na ku te", translation: "不必" },
        ],
        translation: "不必担心",
      },
      {
        start: 227.475,
        end: 228.646,
        words: [
          { text: "いい", romaji: "ii", translation: "好" },
          { text: "んだ", romaji: "nda" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "没关系",
      },
    ],
    translation: "你不必担心",
  },
  {
    id: "line-88",
    start: 228.818,
    end: 231.567,
    sections: [
      {
        start: 228.818,
        end: 229.677,
        words: [{ text: "どんなに", romaji: "donnani" }],
        translation: "无论多么",
      },
      {
        start: 229.677,
        end: 231.567,
        words: [
          { text: "遠く", romaji: "tooku", translation: "远方" },
          { text: "に", romaji: "ni" },
          { text: "いて", romaji: "ite", translation: "在" },
          { text: "も", romaji: "mo" },
        ],
        translation: "相隔多远",
      },
    ],
    translation: "无论相隔有多遥远",
  },
  {
    id: "line-89",
    start: 231.842,
    end: 234.673,
    sections: [
      {
        start: 231.842,
        end: 233.075,
        words: [
          { text: "変わらない", romaji: "kawaranai", translation: "不变" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "不会改变",
      },
      {
        start: 233.075,
        end: 234.673,
        words: [
          { text: "この", romaji: "kono", translation: "这个" },
          { text: "心", romaji: "kokoro", translation: "心" },
        ],
        translation: "这份心",
      },
    ],
    translation: "这颗心都不会因此改变",
  },
  {
    id: "line-90",
    start: 234.954,
    end: 237.807,
    sections: [
      {
        start: 234.954,
        end: 236.061,
        words: [
          { text: "言いたい", romaji: "i i ta i", translation: "想说" },
          { text: "事", romaji: "koto", translation: "事" },
        ],
        translation: "想说的话",
      },
      {
        start: 236.061,
        end: 237.807,
        words: [
          { text: "わかる", romaji: "wakaru", translation: "明白" },
          { text: "でしょ", romaji: "desho", translation: "吧" },
        ],
        translation: "你明白吧",
      },
    ],
    translation: "你知道我想说的话吧",
  },
  {
    id: "line-91",
    start: 237.921,
    end: 241.847,
    sections: [
      {
        start: 237.921,
        end: 239.068,
        words: [{ text: "あなたのこと", romaji: "a na ta no ko to" }],
        translation: "你的事",
      },
      {
        start: 239.068,
        end: 241.847,
        words: [
          { text: "待ってる", romaji: "matte ru", translation: "等待" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "一直等着",
      },
    ],
    translation: "我一直都在等着你",
  },
  {
    id: "line-92",
    start: 241.978,
    end: 242.813,
    sections: [
      {
        start: 241.978,
        end: 242.813,
        words: [
          { text: "俺", romaji: "ore", translation: "我" },
          { text: "は", romaji: "wa" },
          { text: "どこも", romaji: "doko mo", translation: "哪里也" },
          { text: "行かない", romaji: "ikanai", translation: "不去" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "我哪里都不去",
  },
  {
    id: "line-93",
    start: 242.823,
    end: 243.962,
    sections: [
      {
        start: 242.823,
        end: 243.962,
        words: [
          { text: "ここ", romaji: "koko", translation: "这里" },
          { text: "に", romaji: "ni" },
          { text: "いる", romaji: "iru" },
          { text: "けれど", romaji: "keredo", translation: "虽然" },
        ],
      },
    ],
    translation: "一直在此守候",
  },
  {
    id: "line-94",
    start: 244.082,
    end: 246.056,
    sections: [
      {
        start: 244.082,
        end: 244.901,
        words: [{ text: "探し続ける", romaji: "sa ga shi tsu zu ke ru" }],
        translation: "继续寻找",
      },
      {
        start: 244.901,
        end: 246.056,
        words: [
          { text: "あなた", romaji: "anata", translation: "你" },
          { text: "の", romaji: "no" },
          { text: "顔", romaji: "kao", translation: "脸" },
        ],
        translation: "你的脸",
      },
    ],
    translation: "继续寻找你的脸庞",
  },
  {
    id: "line-95",
    start: 246.322,
    end: 246.836,
    sections: [
      {
        start: 246.322,
        end: 246.836,
        words: [{ text: "Your" }, { text: "笑顔", romaji: "e gao", translation: "笑容" }],
      },
    ],
    translation: "想着即便是现在",
  },
  {
    id: "line-96",
    start: 246.859,
    end: 248.953,
    sections: [
      {
        start: 246.859,
        end: 248.953,
        words: [
          { text: "今でも", romaji: "ima demo", translation: "如今依然" },
          { text: "触れ", romaji: "fure", translation: "触碰" },
          { text: "そう", romaji: "sou", translation: "好像" },
          { text: "だって", romaji: "datte", translation: "即使" },
        ],
      },
    ],
    translation: "你的笑容也触手可及",
  },
  {
    id: "line-97",
    start: 249.466,
    end: 252.266,
    sections: [
      {
        start: 249.466,
        end: 250.626,
        words: [{ text: "思いながら", romaji: "o mo i na ga ra" }],
        translation: "一边想着",
      },
      {
        start: 250.626,
        end: 252.266,
        words: [
          { text: "手", romaji: "te", translation: "手" },
          { text: "を", romaji: "wo" },
          { text: "伸ばせば", romaji: "no ba se ba", translation: "伸出手" },
          { text: "君", romaji: "kimi", translation: "你" },
          { text: "は", romaji: "wa" },
        ],
        translation: "伸出手就能够到你",
      },
    ],
    translation: "伸出手仿佛就能触碰到你",
  },
  {
    id: "line-98",
    start: 252.367,
    end: 253.29,
    sections: [
      {
        start: 252.367,
        end: 253.29,
        words: [{ text: "あなたのこと", romaji: "a na ta no ko to" }],
      },
    ],
    translation: "关于你的事",
  },
  {
    id: "line-99",
    start: 253.383,
    end: 254.635,
    sections: [
      {
        start: 253.383,
        end: 254.635,
        words: [
          { text: "私", romaji: "wa ta shi", translation: "我" },
          { text: "は", romaji: "wa" },
          { text: "今でも", romaji: "ima demo", translation: "如今依然" },
        ],
      },
    ],
    translation: "直到现在",
  },
  {
    id: "line-100",
    start: 254.776,
    end: 257.417,
    sections: [
      {
        start: 254.776,
        end: 257.417,
        words: [
          { text: "思い", romaji: "omoi", translation: "思念" },
          { text: "続けて", romaji: "tsu zu ke te", translation: "持续" },
          { text: "いる", romaji: "iru" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "我的思念还在延续",
  },
  {
    id: "line-101",
    start: 257.417,
    end: 260.196,
    sections: [
      {
        start: 257.417,
        end: 258.337,
        words: [
          { text: "いくら", romaji: "ikura", translation: "无论多少" },
          { text: "時", romaji: "toki", translation: "时间" },
        ],
        translation: "无论多少时间",
      },
      {
        start: 258.337,
        end: 259.011,
        words: [{ text: "流れて", romaji: "na ga re te" }],
        translation: "流逝",
      },
      {
        start: 259.011,
        end: 260.196,
        words: [{ text: "行こうと", romaji: "i kou to" }],
        translation: "即便离去",
      },
    ],
    translation: "不管时间如何地流逝",
  },
  {
    id: "line-102",
    start: 260.729,
    end: 262.059,
    sections: [
      {
        start: 260.729,
        end: 262.059,
        words: [{ text: "I'm" }, { text: "by" }, { text: "your" }, { text: "side" }, { text: "baby" }],
      },
    ],
    translation: "我永远",
  },
  {
    id: "line-103",
    start: 262.151,
    end: 263.459,
    sections: [
      {
        start: 262.151,
        end: 263.459,
        words: [{ text: "いつでも", romaji: "itsudemo" }],
      },
    ],
    translation: "都在你身边",
  },
  {
    id: "line-104",
    start: 263.68,
    end: 266.579,
    sections: [
      {
        start: 263.68,
        end: 266.579,
        words: [{ text: "So" }, { text: "どんなに", romaji: "donnani", translation: "多么" }, { text: "離れて", romaji: "ha na re te", translation: "离开" }, { text: "いようと", romaji: "i you to", translation: "即使" }],
      },
    ],
    translation: "不管我们相隔有多遥远",
  },
  {
    id: "line-105",
    start: 266.764,
    end: 269.703,
    sections: [
      {
        start: 266.764,
        end: 268.418,
        words: [
          { text: "心", romaji: "kokoro", translation: "心" },
          { text: "の", romaji: "no" },
          { text: "中", romaji: "naka", translation: "之中" },
          { text: "で", romaji: "de" },
          { text: "は", romaji: "wa" },
        ],
        translation: "在我心里",
      },
      {
        start: 268.418,
        end: 269.703,
        words: [{ text: "いつでも", romaji: "itsudemo" }],
        translation: "无论何时",
      },
    ],
    translation: "虽然在我心里无论何时",
  },
  {
    id: "line-106",
    start: 269.855,
    end: 272.618,
    sections: [
      {
        start: 269.855,
        end: 271.273,
        words: [
          { text: "一緒に", romaji: "is sho ni", translation: "一起" },
          { text: "いる", romaji: "iru" },
          { text: "けど", romaji: "kedo", translation: "但是" },
        ],
        translation: "虽然在一起",
      },
      {
        start: 271.273,
        end: 272.618,
        words: [
          { text: "寂しい", romaji: "sa bi shii", translation: "寂寞" },
          { text: "んだ", romaji: "nda" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "但仍寂寞",
      },
    ],
    translation: "都与你同在但仍会寂寞",
  },
  {
    id: "line-107",
    start: 272.727,
    end: 273.532,
    sections: [
      {
        start: 272.727,
        end: 273.532,
        words: [{ text: "So" }, { text: "baby" }, { text: "please" }],
      },
    ],
    translation: "所以亲爱的",
  },
  {
    id: "line-108",
    start: 273.64,
    end: 275.306,
    sections: [
      {
        start: 273.64,
        end: 275.306,
        words: [{ text: "ただ", romaji: "tada", translation: "只是" }, { text: "hurry" }, { text: "back" }, { text: "home" }],
      },
    ],
    translation: "拜托你快回家",
  },
  {
    id: "line-109",
    start: 275.912,
    end: 278.492,
    sections: [
      {
        start: 275.912,
        end: 277.201,
        words: [{ text: "あなたのこと", romaji: "a na ta no ko to" }],
        translation: "你的事",
      },
      {
        start: 277.201,
        end: 278.492,
        words: [
          { text: "私", romaji: "wa ta shi", translation: "我" },
          { text: "は", romaji: "wa" },
          { text: "今でも", romaji: "ima demo", translation: "如今依然" },
        ],
        translation: "如今依然",
      },
    ],
    translation: "关于你的事 直到现在",
  },
  {
    id: "line-110",
    start: 278.674,
    end: 281.448,
    sections: [
      {
        start: 278.674,
        end: 281.448,
        words: [
          { text: "思い", romaji: "omoi", translation: "思念" },
          { text: "続けて", romaji: "tsu zu ke te", translation: "持续" },
          { text: "いる", romaji: "iru" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "我的思念还在延续",
  },
  {
    id: "line-111",
    start: 281.486,
    end: 284.274,
    sections: [
      {
        start: 281.486,
        end: 282.431,
        words: [
          { text: "いくら", romaji: "ikura", translation: "无论多少" },
          { text: "時", romaji: "toki", translation: "时间" },
        ],
        translation: "无论多少时间",
      },
      {
        start: 282.431,
        end: 283.146,
        words: [{ text: "流れて", romaji: "na ga re te" }],
        translation: "流逝",
      },
      {
        start: 283.146,
        end: 284.274,
        words: [{ text: "行こうと", romaji: "i kou to" }],
        translation: "即便离去",
      },
    ],
    translation: "不管时间如何地流逝",
  },
  {
    id: "line-112",
    start: 284.743,
    end: 285.939,
    sections: [
      {
        start: 284.743,
        end: 285.939,
        words: [{ text: "I'm" }, { text: "by" }, { text: "your" }, { text: "side" }, { text: "baby" }],
      },
    ],
    translation: "我永远",
  },
  {
    id: "line-113",
    start: 286.047,
    end: 287.587,
    sections: [
      {
        start: 286.047,
        end: 287.587,
        words: [{ text: "いつでも", romaji: "itsudemo" }],
      },
    ],
    translation: "都在你身边",
  },
  {
    id: "line-114",
    start: 287.76,
    end: 290.548,
    sections: [
      {
        start: 287.76,
        end: 290.548,
        words: [{ text: "So" }, { text: "どんなに", romaji: "donnani", translation: "多么" }, { text: "離れて", romaji: "ha na re te", translation: "离开" }, { text: "いようと", romaji: "i you to", translation: "即使" }],
      },
    ],
    translation: "不管我们相隔有多遥远",
  },
  {
    id: "line-115",
    start: 290.712,
    end: 293.678,
    sections: [
      {
        start: 290.712,
        end: 292.394,
        words: [
          { text: "心", romaji: "kokoro", translation: "心" },
          { text: "の", romaji: "no" },
          { text: "中", romaji: "naka", translation: "之中" },
          { text: "で", romaji: "de" },
          { text: "は", romaji: "wa" },
        ],
        translation: "在我心里",
      },
      {
        start: 292.394,
        end: 293.678,
        words: [{ text: "いつでも", romaji: "itsudemo" }],
        translation: "无论何时",
      },
    ],
    translation: "虽然在我心里无论何时",
  },
  {
    id: "line-116",
    start: 293.8,
    end: 296.562,
    sections: [
      {
        start: 293.8,
        end: 295.16,
        words: [
          { text: "一緒に", romaji: "is sho ni", translation: "一起" },
          { text: "いる", romaji: "iru" },
          { text: "けど", romaji: "kedo", translation: "但是" },
        ],
        translation: "虽然在一起",
      },
      {
        start: 295.16,
        end: 296.562,
        words: [
          { text: "寂しい", romaji: "sa bi shii", translation: "寂寞" },
          { text: "んだ", romaji: "nda" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "但仍寂寞",
      },
    ],
    translation: "都与你同在但仍会寂寞",
  },
  {
    id: "line-117",
    start: 296.759,
    end: 297.524,
    sections: [
      {
        start: 296.759,
        end: 297.524,
        words: [{ text: "So" }, { text: "baby" }, { text: "please" }],
      },
    ],
    translation: "所以亲爱的",
  },
  {
    id: "line-118",
    start: 297.656,
    end: 299.183,
    sections: [
      {
        start: 297.656,
        end: 299.183,
        words: [{ text: "ただ", romaji: "tada", translation: "只是" }, { text: "hurry" }, { text: "back" }, { text: "home" }],
      },
    ],
    translation: "拜托你快回家",
  },
];

export const songSobaniru = defineSongCourse(
  {
    id: "song-sobaniru",
    title: "そばにいるね",
    description: "青山テルマ/SoulJa《そばにいるね》[机翻]",
    category: "song",
    badge: "歌曲 03",
  },
  {
    title: "そばにいるね",
    artist: "青山テルマ/SoulJa",
    audioSrc: "audio/songs/sobaniru.mp3",
    lyrics: lyricDrafts,
  },
);
