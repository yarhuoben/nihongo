import type { Course } from "@/lib/courses/types";
import { start } from "./start";
import { kanaA } from "./kana-a";
import { kanaKa } from "./kana-ka";
import { kanaSa } from "./kana-sa";
import { kanaTa } from "./kana-ta";
import { kanaNa } from "./kana-na";
import { kanaHa } from "./kana-ha";
import { kanaMa } from "./kana-ma";
import { kanaYa } from "./kana-ya";
import { kanaRa } from "./kana-ra";
import { kanaWa } from "./kana-wa";
import { kanaDakuten } from "./kana-dakuten";
import { kanaYouon } from "./kana-youon";
import { songSpiral } from "./song-spiral";
import { songNandemonaiya } from "./song-nandemonaiya";
/** 新增课程：创建 courses/*.ts 配置后在此登记即可被目录与路由自动读取。 */
export const courses: Course[] = [start, kanaA, kanaKa, kanaSa, kanaTa, kanaNa, kanaHa, kanaMa, kanaYa, kanaRa, kanaWa, kanaYouon, kanaDakuten, songSpiral, songNandemonaiya];
