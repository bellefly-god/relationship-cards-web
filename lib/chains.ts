import type { Card } from "./cards";
import type { RelationshipId } from "./relationships";

export type Chain = {
  id: string;
  name: string;
  en: string;
  blurb: string;
  relationship: RelationshipId;
  /** 依次的卡片 slug */
  steps: string[];
};

/**
 * 追问系列：一组有先后顺序的卡，后一张接着前一张的回答往下问。
 * 不强制按顺序，详情页只给一张「下一张」，可以换、也可以不接。
 */
export const CHAINS: Chain[] = [
  {
    id: "mood",
    name: "今天的情绪",
    en: "Today's Weather",
    blurb: "从一句「今天什么天气」开始，慢慢问到哪里被触动。",
    relationship: "couple",
    steps: ["jin-tian-de-tian-qi", "tian-qi-shi-zen-me-bian-de", "qing-xu-shang-lai-de-shi-hou"],
  },
  {
    id: "distance",
    name: "最近的距离",
    en: "A Little Far",
    blurb: "先承认那一刻离得有点远，再说清楚下次怎么靠近。",
    relationship: "couple",
    steps: ["you-dian-yuan-de-na-tian", "zhi-qian-fa-sheng-le-shen-me", "xia-ci-zen-me-kao-jin"],
  },
  {
    id: "family",
    name: "家里的沉默",
    en: "Family Silence",
    blurb: "那件大家都知道、却从不提起的事，可以只讲自己记得的部分。",
    relationship: "family",
    steps: ["da-jia-dou-zhi-dao-de-shi", "di-yi-ci-zhi-dao", "xiang-wen-yi-ge-ren"],
  },
  {
    id: "future",
    name: "一年后的我们",
    en: "One Year Later",
    blurb: "从想去的画面，倒推到这个月能做的一件小事。",
    relationship: "couple",
    steps: ["yi-nian-hou-de-jin-tian", "xian-zai-neng-zuo-de-xiao-shi", "zui-ke-neng-ka-zai-na"],
  },
  {
    id: "thanks",
    name: "没说出口的谢谢",
    en: "The Unsaid Thanks",
    blurb: "一件小事、一句迟到的谢谢，最后当场说出来。",
    relationship: "close-friends",
    steps: ["yi-zhi-mei-dao-xie-de-shi", "dang-shi-wei-shen-me-mei-shuo", "xian-zai-shuo-chu-lai"],
  },
  {
    id: "first-meet",
    name: "第一次见面",
    en: "First Meeting",
    blurb: "从第一次见面的样子，聊到那天想对现在的自己说什么。",
    relationship: "friends",
    steps: ["di-yi-ci-jian-ni-de-yang-zi", "you-dian-yi-si-de-shun-jian", "na-tian-de-ti-xing"],
  },
];

export const chainById = (id: string) => CHAINS.find((c) => c.id === id);

/** 卡片属于哪个系列、第几张 */
export function chainOf(card: Card) {
  if (!card.chain) return null;
  const chain = chainById(card.chain);
  if (!chain) return null;
  const found = chain.steps.indexOf(card.slug);
  const index = found >= 0 ? found : (card.chainStep ?? 1) - 1;
  return { chain, index, total: chain.steps.length };
}

/** 系列里除当前卡之外的其它 slug */
export function chainSiblingSlugs(card: Card): string[] {
  const info = chainOf(card);
  if (!info) return [];
  return info.chain.steps.filter((slug) => slug !== card.slug);
}
