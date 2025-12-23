
import { EventDateInfo, ActivityZone } from './types';

export const EVENT_TITLE = "深夜書店與療癒音樂祭";
export const EVENT_SUBTITLE = "城市微光：在文字與音符中，與自己重逢";
export const EVENT_PURPOSE = "這是一個結合「閱讀」、「輕音樂」與「香氛」的沈浸式體驗活動，旨在為繁忙的都市人提供一個心靈放空的棲息地。這不是一場熱鬧喧囂的嘉年華，而是一場「安靜的集體慶典」。";

export const EVENT_DATES: EventDateInfo[] = [
  {
    id: "2026-03-14",
    date: "2026年3月14日",
    weekday: "週六",
    timeRange: "18:00 – 23:00",
    featuredArtist: "民謠女聲 - 曉星"
  },
  {
    id: "2026-03-15",
    date: "2026年3月15日",
    weekday: "週日",
    timeRange: "18:00 – 23:00",
    featuredArtist: "環境電子 - 漠光"
  }
];

export const LOCATION = {
  primary: "華山 1914 文化創意產業園區 - 中央藝文公園 (大草皮)",
  secondary: "市中心獨立書店延伸戶外空間",
  note: "當夜幕低垂，現場將點亮無數暖黃色的微光燈泡。"
};

export const ZONES: ActivityZone[] = [
  {
    title: "【微光書棚】",
    description: "邀請獨立書店策展，精選「深夜療癒」系列書籍。讀者可以在地墊、懶骨頭上席地而坐，借閱或購書。",
    icon: "📖"
  },
  {
    title: "【耳機音樂會】",
    description: "採用 Silent Disco 模式，參加者戴上無線耳機，聆聽民謠歌手或環境音樂家現場表演。你可以隨意走動，卻不會干擾到城市的安寧。",
    icon: "🎧"
  },
  {
    title: "【氣味實驗室】",
    description: "現場提供天然精油與花草茶，透過嗅覺與味覺的雙重饗宴，幫助參與者進入深度放鬆狀態。",
    icon: "🕯️"
  }
];
