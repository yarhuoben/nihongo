import { defineSongCourse } from "./_song-helpers";
import type { SongLyricDraft } from "@/lib/courses/types";

const lyricDrafts: SongLyricDraft[] = [
  {
    id: "line-1",
    start: 1.148,
    end: 2.557,
    sections: [
      {
        start: 1.148,
        end: 2.557,
        words: [
          { text: "ねぇ", romaji: "ne e" },
          { text: "もしも", romaji: "mo shi mo", translation: "如果" },
        ],
      },
    ],
    translation: "如果说",
  },
  {
    id: "line-2",
    start: 2.99,
    end: 6.414,
    sections: [
      {
        start: 2.99,
        end: 6.414,
        words: [
          { text: "全て", romaji: "su be te", translation: "一切" },
          { text: "投げ捨てられたら", romaji: "na ge su te~ ra re ta ra", translation: "若能舍弃" },
        ],
      },
    ],
    translation: "能将一切都舍弃的话",
  },
  {
    id: "line-3",
    start: 6.606,
    end: 7.967,
    sections: [
      {
        start: 6.606,
        end: 7.967,
        words: [{ text: "笑って", romaji: "wa ra tte" }],
      },
    ],
    translation: "就这样笑着得过且过",
  },
  {
    id: "line-4",
    start: 8.653,
    end: 12.065,
    sections: [
      {
        start: 8.653,
        end: 10.374,
        words: [
          { text: "生きる", romaji: "i ki ru", translation: "活着" },
          { text: "こと", romaji: "ko to" },
          { text: "が", romaji: "ga" },
        ],
        translation: "活着这件事",
      },
      {
        start: 10.374,
        end: 12.065,
        words: [
          { text: "楽", romaji: "ra~ ku", translation: "快乐,轻松" },
          { text: "に", romaji: "ni" },
          { text: "なる", romaji: "na ru", translation: "变得" },
          { text: "の", romaji: "no" },
        ],
        translation: "会变得轻松吗",
      },
    ],
    translation: "是不是就能得到解脱",
  },
  {
    id: "line-5",
    start: 12.257,
    end: 16.331,
    sections: [
      {
        start: 12.257,
        end: 14.025,
        words: [
          { text: "また", romaji: "ma ta", translation: "又" },
          { text: "胸", romaji: "mu ne", translation: "心" },
          { text: "が", romaji: "ga" },
        ],
        translation: "我的心又",
      },
      {
        start: 14.025,
        end: 16.331,
        words: [
          { text: "痛く", romaji: "i ta ku", translation: "痛" },
          { text: "なる", romaji: "na ru", translation: "变得" },
          { text: "から", romaji: "ka ra", translation: "因为" },
        ],
        translation: "开始疼痛",
      },
    ],
    translation: "胸口又再疼痛起来呢",
  },
  {
    id: "line-6",
    start: 16.524,
    end: 20.31,
    sections: [
      {
        start: 16.524,
        end: 17.891,
        words: [
          { text: "もう", romaji: "mo u(o)", translation: "已经" },
          { text: "何も", romaji: "na ni mo", translation: "什么" },
        ],
        translation: "什么都",
      },
      {
        start: 17.891,
        end: 20.31,
        words: [
          { text: "言わないで", romaji: "i wa na i de", translation: "别说" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "别说了",
      },
    ],
    translation: "够了 什么都不要说了啊",
  },
  {
    id: "line-7",
    start: 46.589,
    end: 47.781,
    sections: [
      {
        start: 46.589,
        end: 47.781,
        words: [
          { text: "ねぇ", romaji: "ne e" },
          { text: "もしも", romaji: "mo shi mo", translation: "如果" },
        ],
      },
    ],
    translation: "如果说",
  },
  {
    id: "line-8",
    start: 48.605,
    end: 52.022,
    sections: [
      {
        start: 48.605,
        end: 52.022,
        words: [
          { text: "全て", romaji: "su be te", translation: "一切" },
          { text: "忘れられたなら", romaji: "wa su re ra~ re ta na ra", translation: "若能忘记" },
        ],
      },
    ],
    translation: "一切都能尽数忘却的话",
  },
  {
    id: "line-9",
    start: 52.245,
    end: 53.501,
    sections: [
      {
        start: 52.245,
        end: 53.501,
        words: [
          { text: "泣", romaji: "na" },
          { text: "かないで", romaji: "ka na i de" },
        ],
      },
    ],
    translation: "就这样藏起泪水而活",
  },
  {
    id: "line-10",
    start: 54.365,
    end: 57.728,
    sections: [
      {
        start: 54.365,
        end: 56.014,
        words: [
          { text: "生きる", romaji: "i ki ru", translation: "活着" },
          { text: "こと", romaji: "ko to" },
          { text: "も", romaji: "mo" },
        ],
        translation: "活着这件事也",
      },
      {
        start: 56.014,
        end: 57.728,
        words: [
          { text: "楽", romaji: "ra~ ku", translation: "轻松" },
          { text: "に", romaji: "ni" },
          { text: "なる", romaji: "na ru", translation: "变得" },
          { text: "の", romaji: "no" },
        ],
        translation: "会变得轻松吗",
      },
    ],
    translation: "是不是也算是种解脱",
  },
  {
    id: "line-11",
    start: 57.952,
    end: 62.072,
    sections: [
      {
        start: 57.952,
        end: 60.432,
        words: [
          { text: "でも", romaji: "de mo", translation: "但是" },
          { text: "そんな", romaji: "so n na", translation: "那样的" },
          { text: "事", romaji: "ko to", translation: "事" },
        ],
        translation: "可那样的事",
      },
      {
        start: 60.432,
        end: 62.072,
        words: [
          { text: "出来ない", romaji: "de ki na i", translation: "做不到" },
          { text: "から", romaji: "ka ra", translation: "因为" },
        ],
        translation: "我做不到",
      },
    ],
    translation: "可这些我全都做不到",
  },
  {
    id: "line-12",
    start: 62.256,
    end: 65.935,
    sections: [
      {
        start: 62.256,
        end: 63.64,
        words: [
          { text: "もう", romaji: "mo u(o)", translation: "已经" },
          { text: "何も", romaji: "na ni mo", translation: "什么" },
        ],
        translation: "什么都",
      },
      {
        start: 63.64,
        end: 65.935,
        words: [
          { text: "見せないで", romaji: "mi se na i de", translation: "别让我看" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "别让我看",
      },
    ],
    translation: "够了 什么都不要再给我看啊",
  },
  {
    id: "line-13",
    start: 68.119,
    end: 73.347,
    sections: [
      {
        start: 68.119,
        end: 69.379,
        words: [
          { text: "君", romaji: "ki mi", translation: "你" },
          { text: "に", romaji: "ni" },
        ],
        translation: "对你",
      },
      {
        start: 69.379,
        end: 73.347,
        words: [
          { text: "どれだけ", romaji: "do re da ke", translation: "多么" },
          { text: "近づいて", romaji: "chi ka zu i te", translation: "靠近" },
          { text: "も", romaji: "mo" },
        ],
        translation: "无论多么靠近",
      },
    ],
    translation: "就算怎样接近你",
  },
  {
    id: "line-14",
    start: 73.643,
    end: 79.179,
    sections: [
      {
        start: 73.643,
        end: 76.859,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "の", romaji: "no" },
          { text: "心臓", romaji: "shi n zo u(o)", translation: "心脏" },
          { text: "は", romaji: "ha(wa)" },
        ],
        translation: "我的心脏",
      },
      {
        start: 76.859,
        end: 79.179,
        words: [
          { text: "一つ", romaji: "hi to tsu", translation: "一颗" },
          { text: "だけ", romaji: "da ke", translation: "只" },
        ],
        translation: "只有一颗",
      },
    ],
    translation: "我的心脏亦是仅此唯一的",
  },
  {
    id: "line-15",
    start: 79.427,
    end: 81.955,
    sections: [
      {
        start: 79.427,
        end: 80.755,
        words: [
          { text: "酷い", romaji: "hi do i", translation: "残忍" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "太残忍了",
      },
      {
        start: 80.755,
        end: 81.955,
        words: [
          { text: "酷い", romaji: "hi do i", translation: "残忍" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "太残忍了",
      },
    ],
    translation: "现实是如此的残忍",
  },
  {
    id: "line-16",
    start: 82.163,
    end: 84.897,
    sections: [
      {
        start: 82.163,
        end: 83.271,
        words: [
          { text: "もう", romaji: "mo u(o)", translation: "已经" },
          { text: "いっそ", romaji: "i sso", translation: "干脆" },
        ],
        translation: "索性",
      },
      {
        start: 83.271,
        end: 84.897,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "の", romaji: "no" },
          { text: "体", romaji: "ka ra da", translation: "身体" },
          { text: "を", romaji: "wo" },
        ],
        translation: "把这具身体",
      },
    ],
    translation: "干脆将我的身体",
  },
  {
    id: "line-17",
    start: 85.089,
    end: 87.726,
    sections: [
      {
        start: 85.089,
        end: 87.726,
        words: [
          { text: "壊して", romaji: "ko wa shi te", translation: "摧毁" },
          { text: "引き裂いて", romaji: "hi ki sa i te", translation: "撕裂" },
        ],
      },
    ],
    translation: "破坏吧 撕裂吧",
  },
  {
    id: "line-18",
    start: 87.958,
    end: 90.714,
    sections: [
      {
        start: 87.958,
        end: 89.57,
        words: [
          { text: "好き", romaji: "su ki", translation: "喜欢" },
          { text: "な", romaji: "na" },
          { text: "ように", romaji: "yo u(o) ni", translation: "那样" },
        ],
        translation: "随你喜欢",
      },
      {
        start: 89.57,
        end: 90.714,
        words: [
          { text: "して", romaji: "shi te", translation: "做" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "就做吧",
      },
    ],
    translation: "随你喜欢的处置吧",
  },
  {
    id: "line-19",
    start: 90.906,
    end: 93.498,
    sections: [
      {
        start: 90.906,
        end: 93.498,
        words: [
          { text: "叫んで", romaji: "sa ke n de", translation: "呼喊" },
          { text: "藻掻いて", romaji: "mo ga i te", translation: "挣扎" },
        ],
      },
    ],
    translation: "无论怎样哭喊挣扎",
  },
  {
    id: "line-20",
    start: 93.698,
    end: 96.458,
    sections: [
      {
        start: 93.698,
        end: 96.458,
        words: [
          { text: "瞼", romaji: "ma bu ta", translation: "眼睑" },
          { text: "を", romaji: "wo" },
          { text: "腫らして", romaji: "ha ra shi te", translation: "哭肿" },
          { text: "も", romaji: "mo" },
        ],
      },
    ],
    translation: "哪怕双眼都哭到红肿",
  },
  {
    id: "line-21",
    start: 96.642,
    end: 99.288,
    sections: [
      {
        start: 96.642,
        end: 97.97,
        words: [
          { text: "まだ", romaji: "ma da", translation: "依然" },
          { text: "君", romaji: "ki mi", translation: "你" },
          { text: "は", romaji: "ha(wa)" },
        ],
        translation: "你依然",
      },
      {
        start: 97.97,
        end: 99.288,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "の", romaji: "no" },
          { text: "事", romaji: "ko to", translation: "事" },
          { text: "を", romaji: "wo" },
        ],
        translation: "对我的事",
      },
    ],
    translation: "你依然紧紧抱着我",
  },
  {
    id: "line-22",
    start: 99.472,
    end: 102.225,
    sections: [
      {
        start: 99.472,
        end: 102.225,
        words: [
          { text: "抱きしめて", romaji: "da ki shi me te", translation: "抱紧" },
          { text: "離さない", romaji: "ha na sa na i", translation: "不放开" },
        ],
      },
    ],
    translation: "不肯放手",
  },
  {
    id: "line-23",
    start: 102.425,
    end: 103.497,
    sections: [
      {
        start: 102.425,
        end: 103.497,
        words: [
          { text: "もう", romaji: "mo u(o)", translation: "已经" },
          { text: "いい", romaji: "i i", translation: "好" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "已经够了啊",
  },
  {
    id: "line-24",
    start: 115.102,
    end: 116.462,
    sections: [
      {
        start: 115.102,
        end: 116.462,
        words: [
          { text: "ねぇ", romaji: "ne e" },
          { text: "もしも", romaji: "mo shi mo", translation: "如果" },
        ],
      },
    ],
    translation: "如果说",
  },
  {
    id: "line-25",
    start: 117.238,
    end: 120.574,
    sections: [
      {
        start: 117.238,
        end: 118.886,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "の", romaji: "no" },
          { text: "願い", romaji: "ne ga i", translation: "愿望" },
          { text: "が", romaji: "ga" },
        ],
        translation: "我的愿望",
      },
      {
        start: 118.886,
        end: 120.574,
        words: [
          { text: "叶う", romaji: "ka na u", translation: "实现" },
          { text: "なら", romaji: "na ra", translation: "如果" },
        ],
        translation: "若能实现",
      },
    ],
    translation: "我的愿望能得以实现的话",
  },
  {
    id: "line-26",
    start: 120.814,
    end: 126.259,
    sections: [
      {
        start: 120.814,
        end: 124.619,
        words: [
          { text: "君", romaji: "ki mi", translation: "你" },
          { text: "と", romaji: "to" },
          { text: "同じ", romaji: "o na ji", translation: "同样" },
          { text: "もの", romaji: "mo no", translation: "东西" },
          { text: "が", romaji: "ga" },
        ],
        translation: "和你一样的东西",
      },
      {
        start: 124.619,
        end: 126.259,
        words: [
          { text: "欲しい", romaji: "ho shi i", translation: "想要" },
          { text: "んだ", romaji: "n da" },
        ],
        translation: "我想要",
      },
    ],
    translation: "我想要得到与你相同的事物呢",
  },
  {
    id: "line-27",
    start: 126.563,
    end: 130.664,
    sections: [
      {
        start: 126.563,
        end: 128.603,
        words: [
          { text: "でも", romaji: "de mo", translation: "但是" },
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "に", romaji: "ni" },
          { text: "は", romaji: "ha(wa)" },
        ],
        translation: "但我这里",
      },
      {
        start: 128.603,
        end: 130.664,
        words: [
          { text: "存在", romaji: "so n za i", translation: "存在" },
          { text: "しない", romaji: "shi na i", translation: "不" },
          { text: "から", romaji: "ka ra", translation: "因为" },
        ],
        translation: "并不存在",
      },
    ],
    translation: "但因为对我而言那般东西并不存在",
  },
  {
    id: "line-28",
    start: 130.879,
    end: 134.319,
    sections: [
      {
        start: 130.879,
        end: 132.239,
        words: [
          { text: "じゃあ", romaji: "jya a", translation: "那么" },
          { text: "せめて", romaji: "se me te", translation: "至少" },
        ],
        translation: "那至少",
      },
      {
        start: 132.239,
        end: 134.319,
        words: [
          { text: "此処", romaji: "ko ko", translation: "这里" },
          { text: "に", romaji: "ni" },
          { text: "来て", romaji: "ki te", translation: "来" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "来到这里吧",
      },
    ],
    translation: "那至少让你留在我的身边也好",
  },
  {
    id: "line-29",
    start: 162.519,
    end: 167.659,
    sections: [
      {
        start: 162.519,
        end: 163.639,
        words: [
          { text: "君", romaji: "ki mi", translation: "你" },
          { text: "に", romaji: "ni" },
        ],
        translation: "对你",
      },
      {
        start: 163.639,
        end: 167.659,
        words: [
          { text: "どれだけ", romaji: "do re da ke", translation: "多么" },
          { text: "愛されて", romaji: "a i sa re te", translation: "被爱" },
          { text: "も", romaji: "mo" },
        ],
        translation: "无论多么被爱",
      },
    ],
    translation: "无论你有多么爱我",
  },
  {
    id: "line-30",
    start: 167.971,
    end: 173.531,
    sections: [
      {
        start: 167.971,
        end: 171.131,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "の", romaji: "no" },
          { text: "心臓", romaji: "shi n zo u(o)", translation: "心脏" },
          { text: "は", romaji: "ha(wa)" },
        ],
        translation: "我的心脏",
      },
      {
        start: 171.131,
        end: 173.531,
        words: [
          { text: "一つ", romaji: "hi to tsu", translation: "一颗" },
          { text: "だけ", romaji: "dake", translation: "只" },
        ],
        translation: "只有一颗",
      },
    ],
    translation: "我的心脏亦是仅此唯一的",
  },
  {
    id: "line-31",
    start: 173.739,
    end: 176.361,
    sections: [
      {
        start: 173.739,
        end: 175.185,
        words: [
          { text: "やめて", romaji: "ya me te", translation: "停下" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "停下吧",
      },
      {
        start: 175.185,
        end: 176.361,
        words: [
          { text: "やめて", romaji: "ya me te", translation: "停下" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "停下吧",
      },
    ],
    translation: "到此为止吧",
  },
  {
    id: "line-32",
    start: 176.633,
    end: 179.522,
    sections: [
      {
        start: 176.633,
        end: 179.522,
        words: [
          { text: "優しく", romaji: "ya sa shi ku", translation: "温柔地" },
          { text: "しないで", romaji: "shi na i de", translation: "不要" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "别再对我那么温柔",
  },
  {
    id: "line-33",
    start: 179.738,
    end: 182.234,
    sections: [
      {
        start: 179.738,
        end: 181.002,
        words: [{ text: "どうしても", romaji: "do u(o) shi te mo" }],
        translation: "无论如何",
      },
      {
        start: 181.002,
        end: 182.234,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "に", romaji: "ni" },
          { text: "は", romaji: "ha(wa)" },
        ],
        translation: "对我来说",
      },
    ],
    translation: "无论如何我始终都",
  },
  {
    id: "line-34",
    start: 182.498,
    end: 185.162,
    sections: [
      {
        start: 182.498,
        end: 185.162,
        words: [
          { text: "理解", romaji: "ri ka i", translation: "理解" },
          { text: "が", romaji: "ga" },
          { text: "できない", romaji: "de ki na i", translation: "无法" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "无法理解这种感情",
  },
  {
    id: "line-35",
    start: 185.586,
    end: 188.058,
    sections: [
      {
        start: 185.586,
        end: 186.858,
        words: [
          { text: "痛い", romaji: "i ta i", translation: "痛" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "好痛",
      },
      {
        start: 186.858,
        end: 188.058,
        words: [
          { text: "痛い", romaji: "i ta i", translation: "痛" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "好痛",
      },
    ],
    translation: "让我心痛至此的感情",
  },
  {
    id: "line-36",
    start: 188.322,
    end: 191.106,
    sections: [
      {
        start: 188.322,
        end: 191.106,
        words: [
          { text: "言葉", romaji: "ko to ba", translation: "语言" },
          { text: "で", romaji: "de" },
          { text: "教えて", romaji: "o shi e te", translation: "告诉我" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "能否用语言让我了解",
  },
  {
    id: "line-37",
    start: 191.29,
    end: 193.92,
    sections: [
      {
        start: 191.29,
        end: 193.92,
        words: [
          { text: "こんな", romaji: "kon na", translation: "这样的" },
          { text: "の", romaji: "no" },
          { text: "知らない", romaji: "shi ra na i", translation: "不知道" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "这样的事情我不懂啊",
  },
  {
    id: "line-38",
    start: 194.272,
    end: 197.225,
    sections: [
      {
        start: 194.272,
        end: 197.225,
        words: [
          { text: "独り", romaji: "ho to ri", translation: "独自" },
          { text: "に", romaji: "ni" },
          { text: "しないで", romaji: "shi na i de", translation: "不要" },
        ],
      },
    ],
    translation: "不要丢下我一个人好不好",
  },
  {
    id: "line-39",
    start: 201.577,
    end: 204.194,
    sections: [
      {
        start: 201.577,
        end: 202.969,
        words: [
          { text: "酷い", romaji: "hi do i", translation: "残忍" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "太残忍了",
      },
      {
        start: 202.969,
        end: 204.194,
        words: [
          { text: "酷い", romaji: "hi do i", translation: "残忍" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "太残忍了",
      },
    ],
    translation: "现实是如此的残忍",
  },
  {
    id: "line-40",
    start: 204.417,
    end: 207.036,
    sections: [
      {
        start: 204.417,
        end: 205.447,
        words: [
          { text: "もう", romaji: "mo u(o)", translation: "已经" },
          { text: "いっそ", romaji: "i sso", translation: "干脆" },
        ],
        translation: "索性",
      },
      {
        start: 205.447,
        end: 207.036,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "の", romaji: "no" },
          { text: "体", romaji: "ka ra da", translation: "身体" },
          { text: "を", romaji: "wo" },
        ],
        translation: "把这具身体",
      },
    ],
    translation: "干脆将我的身体",
  },
  {
    id: "line-41",
    start: 207.259,
    end: 209.893,
    sections: [
      {
        start: 207.259,
        end: 209.893,
        words: [
          { text: "壊して", romaji: "ko wa shi te", translation: "摧毁" },
          { text: "引き裂いて", romaji: "hi ki sa i te", translation: "撕裂" },
        ],
      },
    ],
    translation: "破坏吧 撕裂吧",
  },
  {
    id: "line-42",
    start: 210.132,
    end: 212.804,
    sections: [
      {
        start: 210.132,
        end: 211.777,
        words: [
          { text: "好き", romaji: "su ki", translation: "喜欢" },
          { text: "な", romaji: "na" },
          { text: "ように", romaji: "yo u(o) ni", translation: "那样" },
        ],
        translation: "随你喜欢",
      },
      {
        start: 211.777,
        end: 212.804,
        words: [
          { text: "して", romaji: "shi te", translation: "做" },
          { text: "よ", romaji: "yo" },
        ],
        translation: "就做吧",
      },
    ],
    translation: "随你喜欢的处置吧",
  },
  {
    id: "line-43",
    start: 213.004,
    end: 215.62,
    sections: [
      {
        start: 213.004,
        end: 215.62,
        words: [
          { text: "叫んで", romaji: "sa ke n de", translation: "呼喊" },
          { text: "藻掻いて", romaji: "mo ga i te", translation: "挣扎" },
        ],
      },
    ],
    translation: "无论怎样哭喊挣扎",
  },
  {
    id: "line-44",
    start: 215.82,
    end: 218.527,
    sections: [
      {
        start: 215.82,
        end: 218.527,
        words: [
          { text: "瞼", romaji: "ma bu ta", translation: "眼睑" },
          { text: "を", romaji: "wo" },
          { text: "腫らして", romaji: "ha ra shi te", translation: "哭肿" },
          { text: "も", romaji: "mo" },
        ],
      },
    ],
    translation: "哪怕双眼都哭到红肿",
  },
  {
    id: "line-45",
    start: 218.736,
    end: 221.473,
    sections: [
      {
        start: 218.736,
        end: 220.135,
        words: [
          { text: "まだ", romaji: "ma da", translation: "依然" },
          { text: "君", romaji: "ki mi", translation: "你" },
          { text: "は", romaji: "wa" },
        ],
        translation: "你依然",
      },
      {
        start: 220.135,
        end: 221.473,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "の", romaji: "no" },
          { text: "事", romaji: "ko to", translation: "事" },
          { text: "を", romaji: "wo" },
        ],
        translation: "对我的事",
      },
    ],
    translation: "你依然紧紧地抱着我",
  },
  {
    id: "line-46",
    start: 221.665,
    end: 224.4,
    sections: [
      {
        start: 221.665,
        end: 224.4,
        words: [
          { text: "抱きしめて", romaji: "da ki shi me te", translation: "抱紧" },
          { text: "離さない", romaji: "ha na sa na i", translation: "不放开" },
        ],
      },
    ],
    translation: "不肯放手",
  },
  {
    id: "line-47",
    start: 224.591,
    end: 225.615,
    sections: [
      {
        start: 224.591,
        end: 225.615,
        words: [
          { text: "もう", romaji: "mo u", translation: "已经" },
          { text: "いい", romaji: "i i", translation: "好" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "已经够了",
  },
  {
    id: "line-48",
    start: 230.409,
    end: 231.265,
    sections: [
      {
        start: 230.409,
        end: 231.265,
        words: [
          { text: "もう", romaji: "mo u", translation: "已经" },
          { text: "いい", romaji: "i i", translation: "好" },
          { text: "よ", romaji: "yo" },
        ],
      },
    ],
    translation: "真的够了",
  },
  {
    id: "line-49",
    start: 248.813,
    end: 249.885,
    sections: [
      {
        start: 248.813,
        end: 249.885,
        words: [
          { text: "ねぇ", romaji: "ne e" },
          { text: "もしも", romaji: "mo shi mo", translation: "如果" },
        ],
      },
    ],
    translation: "如果说",
  },
  {
    id: "line-50",
    start: 250.765,
    end: 254.079,
    sections: [
      {
        start: 250.765,
        end: 252.935,
        words: [
          { text: "僕", romaji: "bo ku", translation: "我" },
          { text: "に", romaji: "ni" },
          { text: "心", romaji: "ko ko ro", translation: "心" },
          { text: "が", romaji: "ga" },
        ],
        translation: "我若有心",
      },
      {
        start: 252.935,
        end: 254.079,
        words: [
          { text: "ある", romaji: "a ru", translation: "有" },
          { text: "なら", romaji: "na ra", translation: "如果" },
        ],
        translation: "如果拥有",
      },
    ],
    translation: "我也拥有心的话",
  },
  {
    id: "line-51",
    start: 254.335,
    end: 255.623,
    sections: [
      {
        start: 254.335,
        end: 255.623,
        words: [{ text: "どうやって", romaji: "do u(o) ya tte" }],
      },
    ],
    translation: "我该怎么做",
  },
  {
    id: "line-52",
    start: 256.487,
    end: 259.984,
    sections: [
      {
        start: 256.487,
        end: 257.239,
        words: [
          { text: "それ", romaji: "so re", translation: "它" },
          { text: "を", romaji: "wo" },
        ],
        translation: "找到它",
      },
      {
        start: 257.239,
        end: 259.047,
        words: [{ text: "見つければ", romaji: "mi tsu ke re ba" }],
        translation: "若能找到",
      },
      {
        start: 259.047,
        end: 259.984,
        words: [{ text: "いい", romaji: "i i", translation: "好" }, { text: "の", romaji: "no" }, { text: "？" }],
        translation: "可以吗",
      },
    ],
    translation: "才能找到它呢",
  },
  {
    id: "line-53",
    start: 260.093,
    end: 264.153,
    sections: [
      {
        start: 260.093,
        end: 262.885,
        words: [
          { text: "少し", romaji: "su ko shi", translation: "稍微" },
          { text: "微笑んで", romaji: "ho ho e n de", translation: "微笑" },
        ],
        translation: "微微地笑着",
      },
      {
        start: 262.885,
        end: 264.153,
        words: [
          { text: "君", romaji: "ki mi", translation: "你" },
          { text: "が", romaji: "ga" },
          { text: "言う", romaji: "i u", translation: "说" },
        ],
        translation: "你说道",
      },
    ],
    translation: "你微笑着说道",
  },
  {
    id: "line-54",
    start: 264.369,
    end: 267.777,
    sections: [
      {
        start: 264.369,
        end: 265.833,
        words: [{ text: "「" }, { text: "それ", romaji: "so re", translation: "它" }, { text: "は", romaji: "ha(wa)" }, { text: "ね", romaji: "ne" }],
        translation: "那个啊",
      },
      {
        start: 265.833,
        end: 267.777,
        words: [{ text: "ここ", romaji: "ko ko", translation: "这里" }, { text: "に", romaji: "ni" }, { text: "ある", romaji: "a ru", translation: "有" }, { text: "よ", romaji: "yo" }, { text: "」" }],
        translation: "就在这里哦",
      },
    ],
    translation: "那个啊 就在这里哦",
  },
];

export const songKokorosashi = defineSongCourse(
  {
    id: "song-kokorosashi",
    title: "心做し",
    description: "majiko《心做し》",
    category: "song",
    badge: "歌曲 04",
  },
  {
    title: "心做し",
    artist: "majiko",
    audioSrc: "audio/songs/kokorosashi.mp3",
    lyrics: lyricDrafts,
  },
);
