import { defineSongCourse } from "./_song-helpers";
import type { SongLyricDraft } from "@/lib/courses/types";

const lyricDrafts: SongLyricDraft[] = [
  {
    id: "line-1",
    start: 20.699,
    end: 22.434,
    sections: [
      {
        start: 20.699,
        words: [
          { text: "初めて", romaji: "ha ji me te", translation: "第一次" },
          { text: "の", romaji: "no" },
          { text: "ルーブル", romaji: "ru u bu ru", translation: "卢浮宫" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
    ],
    translation: "第一次参观卢浮宫",
  },
  {
    id: "line-2",
    start: 23.011,
    end: 25.1,
    sections: [
      {
        start: 23.011,
        words: [
          { text: "なんて", romaji: "nan te" },
          { text: "ことは", romaji: "ko to ha(wa)" },
          { text: "なかった", romaji: "na ka tta", translation: "没有" },
          { text: "わ", romaji: "wa" },
        ],
      },
    ],
    translation: "却并不觉得震撼",
  },
  {
    id: "line-3",
    start: 25.1,
    end: 26.828,
    sections: [
      {
        start: 25.1,
        words: [
          { text: "私", romaji: "wa ta shi", translation: "我" },
          { text: "だけ", romaji: "da ke", translation: "只" },
          { text: "の", romaji: "no" },
          { text: "モナリザ", romaji: "mo na ri za", translation: "蒙娜丽莎" },
        ],
      },
    ],
    translation: "独属于我的蒙娜丽莎",
  },
  {
    id: "line-4",
    start: 26.942,
    end: 29.044,
    sections: [
      {
        start: 26.942,
        words: [
          { text: "もう", romaji: "mo u", translation: "已经" },
          { text: "とっくに", romaji: "to kku ni", translation: "早就" },
          { text: "出会って", romaji: "de a tte", translation: "遇见" },
          { text: "た", romaji: "ta" },
          { text: "から", romaji: "ka ra", translation: "因为" },
        ],
      },
    ],
    translation: "因为我早已遇见",
  },
  {
    id: "line-5",
    start: 29.374,
    end: 31.104,
    sections: [
      {
        start: 29.374,
        words: [
          { text: "初めて", romaji: "ha ji me te", translation: "第一次" },
          { text: "あなた", romaji: "a na ta", translation: "你" },
          { text: "を", romaji: "wo" },
          { text: "見た", romaji: "mi ta", translation: "看见" },
        ],
      },
    ],
    translation: "初遇你的那天起",
  },
  {
    id: "line-6",
    start: 31.168,
    end: 33.501,
    sections: [
      {
        start: 31.168,
        words: [
          { text: "あの日", romaji: "a no hi", translation: "那一天" },
          { text: "動き出した", romaji: "u go ki da shi ta", translation: "开始转动" },
          { text: "歯車", romaji: "ha gu ru ma", translation: "齿轮" },
        ],
      },
    ],
    translation: "齿轮便开始转动",
  },
  {
    id: "line-7",
    start: 33.678,
    end: 37.863,
    sections: [
      {
        start: 33.678,
        words: [{ text: "止められない", romaji: "to me ra re na i" }],
        translation: "无法阻止",
      },
      {
        start: 34.637,
        words: [
          { text: "喪失", romaji: "so u shitsu", translation: "丧失" },
          { text: "の", romaji: "no" },
          { text: "予感", romaji: "yo kan", translation: "预感" },
        ],
        translation: "丧失的预感",
      },
    ],
    translation: "却无法阻止丧失的预感",
  },
  {
    id: "line-8",
    start: 38.028,
    end: 43.316,
    sections: [
      {
        start: 38.028,
        words: [
          { text: "もう", romaji: "mo u", translation: "已经" },
          { text: "いっぱい", romaji: "ip pai", translation: "很多" },
          { text: "ある", romaji: "a ru", translation: "有" },
          { text: "けど", romaji: "ke do", translation: "虽然" },
        ],
      },
    ],
    translation: "尽管已经拥有了很多",
  },
  {
    id: "line-9",
    start: 43.792,
    end: 46.227,
    sections: [
      {
        start: 43.792,
        words: [
          { text: "もう", romaji: "mo u", translation: "再" },
          { text: "一つ", romaji: "hito tsu", translation: "一个" },
          { text: "増やしましょう", romaji: "fu ya shi ma sho u", translation: "增加吧" },
        ],
      },
    ],
    translation: "但让我们再多加一个吧",
  },
  {
    id: "line-10",
    start: 47.751,
    end: 52.399,
    sections: [
      {
        start: 47.751,
        words: [{ text: "(Can" }, { text: "you" }, { text: "give" }, { text: "me" }],
        translation: "(可以给我",
      },
      {
        start: 49.791,
        words: [{ text: "one" }, { text: "last" }, { text: "kiss?)" }],
        translation: "最后一个吻吗?)",
      },
    ],
    translation: "(可以给我最后一个吻吗?)",
  },
  {
    id: "line-11",
    start: 52.399,
    end: 54.824,
    sections: [
      {
        start: 52.399,
        words: [
          { text: "忘れたくない", romaji: "wa su re ta ku na i", translation: "不想忘记" },
          { text: "こと", romaji: "ko to" },
        ],
      },
    ],
    translation: "我不愿遗忘",
  },
  {
    id: "line-12",
    start: 55.225,
    end: 61.072,
    sections: [
      { start: 55.225, words: [{ text: "Oh" }] },
      { start: 56.033, words: [{ text: "oh" }] },
      { start: 57.169, words: [{ text: "oh" }] },
      { start: 58.207, words: [{ text: "oh" }] },
      { start: 59.434, words: [{ text: "oh" }] },
    ],
  },
  {
    id: "line-13",
    start: 61.072,
    end: 63.553,
    sections: [
      {
        start: 61.072,
        words: [
          { text: "忘れたくない", romaji: "wa su re ta ku na i", translation: "不想忘记" },
          { text: "こと", romaji: "ko to" },
        ],
      },
    ],
    translation: "我不愿遗忘",
  },
  {
    id: "line-14",
    start: 63.791,
    end: 69.631,
    sections: [
      { start: 63.791, words: [{ text: "Oh" }] },
      { start: 65.239, words: [{ text: "oh" }] },
      { start: 65.911, words: [{ text: "oh" }] },
      { start: 67.943, words: [{ text: "oh" }] },
      { start: 68.847, words: [{ text: "oh" }] },
    ],
  },
  {
    id: "line-15",
    start: 69.631,
    end: 72.607,
    sections: [
      {
        start: 69.631,
        words: [
          { text: "I" },
          { text: "love" },
          { text: "you" },
          { text: "more" },
          { text: "than" },
          { text: "you'll" },
          { text: "ever" },
          { text: "know" },
        ],
      },
    ],
    translation: "我比你想象中更爱你",
  },
  {
    id: "line-16",
    start: 80.847,
    end: 82.783,
    sections: [
      {
        start: 80.847,
        words: [
          { text: "「" },
          { text: "写真", romaji: "sha shin", translation: "照片" },
          { text: "は", romaji: "ha(wa)" },
          { text: "苦手", romaji: "ne te", translation: "不擅长" },
          { text: "なんだ", romaji: "na n da" },
          { text: "」" },
        ],
      },
    ],
    translation: "“我不擅长摄影”",
  },
  {
    id: "line-17",
    start: 82.783,
    end: 84.922,
    sections: [
      {
        start: 82.783,
        words: [
          { text: "でも", romaji: "de mo", translation: "但是" },
          { text: "そんな", romaji: "son na", translation: "那样的" },
          { text: "もの", romaji: "mo no", translation: "东西" },
          { text: "は", romaji: "ha(wa)" },
          { text: "いらない", romaji: "i ra na i", translation: "不需要" },
          { text: "わ", romaji: "wa" },
        ],
      },
    ],
    translation: "但我并不需要那种东西",
  },
  {
    id: "line-18",
    start: 84.922,
    end: 86.746,
    sections: [
      {
        start: 84.922,
        words: [
          { text: "あなた", romaji: "a na ta", translation: "你" },
          { text: "が", romaji: "ga" },
          { text: "焼きついた", romaji: "ya ki tsu i ta", translation: "烙印" },
          { text: "まま", romaji: "ma ma" },
        ],
      },
    ],
    translation: "早已将你的身影深深烙印",
  },
  {
    id: "line-19",
    start: 86.907,
    end: 89.12,
    sections: [
      {
        start: 86.907,
        words: [
          { text: "私", romaji: "wa ta shi", translation: "我" },
          { text: "の", romaji: "no" },
          { text: "心", romaji: "ko ko ro", translation: "心" },
          { text: "の", romaji: "no" },
          { text: "プロジェクター", romaji: "pu ro je ku ta a", translation: "投影仪" },
        ],
      },
    ],
    translation: "在我内心的投影仪中",
  },
  {
    id: "line-20",
    start: 89.266,
    end: 90.742,
    sections: [
      {
        start: 89.266,
        words: [
          { text: "寂しくない", romaji: "sa bi shi ku na i", translation: "不寂寞" },
          { text: "ふり", romaji: "fu ri", translation: "假装" },
          { text: "してた", romaji: "shi te ta" },
        ],
      },
    ],
    translation: "一直以来我都在假装不寂寞",
  },
  {
    id: "line-21",
    start: 91.35,
    end: 93.431,
    sections: [
      {
        start: 91.35,
        words: [
          { text: "まあ", romaji: "ma a" },
          { text: "そんな", romaji: "son na", translation: "那样" },
          { text: "の", romaji: "no" },
          { text: "お互い様", romaji: "o ta ga i sa ma", translation: "彼此彼此" },
          { text: "か", romaji: "ka" },
        ],
      },
    ],
    translation: "但其实 在这方面我们都一样",
  },
  {
    id: "line-22",
    start: 93.579,
    end: 95.238,
    sections: [
      {
        start: 93.579,
        words: [
          { text: "誰か", romaji: "da re ka", translation: "某人" },
          { text: "を", romaji: "wo" },
          { text: "求める", romaji: "mo to me ru", translation: "寻求" },
          { text: "こと", romaji: "ko to" },
          { text: "は", romaji: "ha(wa)" },
        ],
      },
    ],
    translation: "对某个人的渴望",
  },
  {
    id: "line-23",
    start: 95.576,
    end: 97.484,
    sections: [
      {
        start: 95.576,
        words: [
          { text: "即ち", romaji: "su na wa chi", translation: "也就是说" },
          { text: "傷つく", romaji: "ki zu tsu ku", translation: "受伤" },
          { text: "こと", romaji: "ko to" },
          { text: "だった", romaji: "da tta" },
        ],
      },
    ],
    translation: "说到底就是一种伤",
  },
  {
    id: "line-24",
    start: 98.194,
    end: 103.444,
    sections: [
      { start: 98.194, words: [{ text: "Oh" }] },
      {
        start: 99.522,
        words: [{ text: "can" }, { text: "you" }, { text: "give" }, { text: "me" }],
        translation: "可以给我",
      },
      {
        start: 101.147,
        words: [{ text: "one" }, { text: "last" }, { text: "kiss?" }],
        translation: "最后一个吻吗?",
      },
    ],
    translation: "可以给我最后一个吻吗?",
  },
  {
    id: "line-25",
    start: 103.721,
    end: 106.605,
    sections: [
      {
        start: 103.721,
        words: [
          { text: "燃えるような", romaji: "mo e ru yo u na", translation: "如燃烧般" },
          { text: "キスを", romaji: "ki su wo", translation: "吻" },
          { text: "しよう", romaji: "shi yo u", translation: "让我们…吧" },
        ],
      },
    ],
    translation: "让我们如火焰燃烧般热烈拥吻吧",
  },
  {
    id: "line-26",
    start: 108.055,
    end: 112.046,
    sections: [
      {
        start: 108.055,
        words: [{ text: "忘れたく", romaji: "wa su re ta ku" }],
        translation: "想要忘记",
      },
      {
        start: 110.686,
        words: [{ text: "ても", romaji: "te mo" }],
        translation: "即使",
      },
    ],
    translation: "让这个吻铭心镂骨",
  },
  {
    id: "line-27",
    start: 112.449,
    end: 115.198,
    sections: [
      {
        start: 112.449,
        words: [
          { text: "忘れられない", romaji: "wa su re ra re na i", translation: "无法忘记" },
          { text: "ほど", romaji: "ho do" },
        ],
      },
    ],
    translation: "永远无法忘怀",
  },
  {
    id: "line-28",
    start: 115.198,
    end: 121.007,
    sections: [
      { start: 115.198, words: [{ text: "Oh" }] },
      { start: 115.887, words: [{ text: "oh" }] },
      { start: 117.095, words: [{ text: "oh" }] },
      { start: 118.511, words: [{ text: "oh" }] },
      { start: 119.759, words: [{ text: "oh" }] },
    ],
  },
  {
    id: "line-29",
    start: 121.007,
    end: 123.476,
    sections: [
      {
        start: 121.007,
        words: [
          { text: "I" },
          { text: "love" },
          { text: "you" },
          { text: "more" },
          { text: "than" },
          { text: "you'll" },
          { text: "ever" },
          { text: "know" },
        ],
      },
    ],
    translation: "我比你想象中更爱你",
  },
  {
    id: "line-30",
    start: 123.767,
    end: 129.614,
    sections: [
      { start: 123.767, words: [{ text: "Oh" }] },
      { start: 124.83, words: [{ text: "oh" }] },
      { start: 125.759, words: [{ text: "oh" }] },
      { start: 127.934, words: [{ text: "oh" }] },
      { start: 128.903, words: [{ text: "oh" }] },
    ],
  },
  {
    id: "line-31",
    start: 129.614,
    end: 132.519,
    sections: [
      {
        start: 129.614,
        words: [
          { text: "I" },
          { text: "love" },
          { text: "you" },
          { text: "more" },
          { text: "than" },
          { text: "you'll" },
          { text: "ever" },
          { text: "know" },
        ],
      },
    ],
    translation: "我比你想象中更爱你",
  },
  {
    id: "line-32",
    start: 149.522,
    end: 154.297,
    sections: [
      {
        start: 149.522,
        words: [{ text: "もう", romaji: "mo u" }],
        translation: "已经",
      },
      {
        start: 151.018,
        words: [{ text: "分かっている", romaji: "wa ka tte i ru" }],
        translation: "明白了",
      },
      {
        start: 153.736,
        words: [{ text: "よ", romaji: "yo" }],
      },
    ],
    translation: "我已经彻底明白",
  },
  {
    id: "line-33",
    start: 155.051,
    end: 158.526,
    sections: [
      {
        start: 155.051,
        words: [
          { text: "この世", romaji: "ko no yo", translation: "这世界" },
          { text: "の", romaji: "no" },
          { text: "終わり", romaji: "owa ri", translation: "终结" },
          { text: "でも", romaji: "de mo", translation: "即使" },
        ],
      },
    ],
    translation: "即使这世界终结",
  },
  {
    id: "line-34",
    start: 159.635,
    end: 164.612,
    sections: [
      {
        start: 159.635,
        words: [{ text: "年をとって", romaji: "to shi wo to tte" }],
        translation: "年华老去",
      },
      {
        start: 162.338,
        words: [{ text: "も", romaji: "mo" }],
        translation: "即使",
      },
    ],
    translation: "即使年华老去",
  },
  {
    id: "line-35",
    start: 166.149,
    end: 168.66,
    sections: [
      {
        start: 166.149,
        words: [
          { text: "忘れられない", romaji: "wa su re ra re na i", translation: "无法忘记" },
          { text: "人", romaji: "hito", translation: "人" },
        ],
      },
    ],
    translation: "你永远是我无法忘记的人",
  },
  {
    id: "line-36",
    start: 168.718,
    end: 170.671,
    sections: [
      {
        start: 168.718,
        words: [
          { text: "Oh" },
          { text: "oh" },
          { text: "oh" },
          { text: "oh" },
          { text: "oh" },
        ],
      },
    ],
  },
  {
    id: "line-37",
    start: 170.671,
    end: 173.188,
    sections: [
      {
        start: 170.671,
        words: [
          { text: "忘れられない", romaji: "wa su re ra re na i", translation: "无法忘记" },
          { text: "人", romaji: "hito", translation: "人" },
        ],
      },
    ],
    translation: "你永远是我无法忘记的人",
  },
  {
    id: "line-38",
    start: 175.472,
    end: 181.256,
    sections: [
      { start: 175.472, words: [{ text: "Oh" }] },
      { start: 176.161, words: [{ text: "oh" }] },
      { start: 177.088, words: [{ text: "oh" }] },
      { start: 179.291, words: [{ text: "oh" }] },
      { start: 180.392, words: [{ text: "oh" }] },
    ],
  },
  {
    id: "line-39",
    start: 181.256,
    end: 183.952,
    sections: [
      {
        start: 181.256,
        words: [
          { text: "I" },
          { text: "love" },
          { text: "you" },
          { text: "more" },
          { text: "than" },
          { text: "you'll" },
          { text: "ever" },
          { text: "know" },
        ],
      },
    ],
    translation: "我比你想象中更爱你",
  },
  {
    id: "line-40",
    start: 184.864,
    end: 189.704,
    sections: [
      { start: 184.864, words: [{ text: "Oh" }] },
      { start: 185.792, words: [{ text: "oh" }] },
      { start: 186.944, words: [{ text: "oh" }] },
      { start: 188.0, words: [{ text: "oh" }] },
      { start: 189.104, words: [{ text: "oh" }] },
    ],
  },
  {
    id: "line-41",
    start: 189.704,
    end: 192.569,
    sections: [
      {
        start: 189.704,
        words: [
          { text: "忘れられない", romaji: "wa su re ra re na i", translation: "无法忘记" },
          { text: "人", romaji: "hito", translation: "人" },
        ],
      },
    ],
    translation: "你永远是我无法忘记的人",
  },
  {
    id: "line-42",
    start: 192.569,
    end: 198.304,
    sections: [
      { start: 192.569, words: [{ text: "Oh" }] },
      { start: 193.61, words: [{ text: "oh" }] },
      { start: 194.8, words: [{ text: "oh" }] },
      { start: 196.368, words: [{ text: "oh" }] },
      { start: 197.4, words: [{ text: "oh" }] },
    ],
  },
  {
    id: "line-43",
    start: 198.304,
    end: 201.192,
    sections: [
      {
        start: 198.304,
        words: [
          { text: "I" },
          { text: "love" },
          { text: "you" },
          { text: "more" },
          { text: "than" },
          { text: "you'll" },
          { text: "ever" },
          { text: "know" },
        ],
      },
    ],
    translation: "我比你想象中更爱你",
  },
  {
    id: "line-44",
    start: 226.208,
    end: 230.576,
    sections: [
      {
        start: 226.208,
        words: [{ text: "吹いていった", romaji: "fu i te i tta" }],
        translation: "吹过",
      },
      {
        start: 228.38,
        words: [
          { text: "風", romaji: "ka ze", translation: "风" },
          { text: "の", romaji: "no" },
          { text: "後", romaji: "a to", translation: "轨迹" },
          { text: "を", romaji: "wo" },
        ],
        translation: "风的轨迹",
      },
    ],
    translation: "追随着风的轨迹",
  },
  {
    id: "line-45",
    start: 230.576,
    end: 235.544,
    sections: [
      {
        start: 230.576,
        words: [{ text: "追いかけた", romaji: "o i ka ke ta" }],
        translation: "追寻",
      },
      {
        start: 232.592,
        words: [
          { text: "眩しい", romaji: "ma bu shi i", translation: "耀眼" },
          { text: "午後", romaji: "go go", translation: "午后" },
        ],
        translation: "耀眼的午后",
      },
    ],
    translation: "在那耀眼的午后",
  },
];

export const songOneLastKiss = defineSongCourse(
  {
    id: "song-onelastkiss",
    title: "One Last Kiss",
    description: "电影《新世纪福音战士：终》主题曲",
    category: "song",
    badge: "歌曲 05",
  },
  {
    title: "One Last Kiss",
    artist: "宇多田ヒカル",
    audioSrc: "audio/songs/onelastkiss.mp3",
    lyrics: lyricDrafts,
  },
);
