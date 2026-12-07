export type RelationshipId =
  | "couple"
  | "dating"
  | "spouse"
  | "friends"
  | "classmates"
  | "family"
  | "roommates"
  | "colleagues"
  | "close-friends"
  | "best-friends"
  | "siblings"
  | "parent-child"
  | "teammates"
  | "partner"
  | "travel-buddies"
  | "pen-pals"
  | "neighbors"
  | "new-friends";

export type ActivityId = "qna" | "bond" | "challenge" | "memory" | "expression" | "choice";

export type Relationship = {
  id: RelationshipId;
  name: string;
  en: string;
  icon: string;
  tint: string;
  blurb: string;
};

export const RELATIONSHIPS: Relationship[] = [
  { id: "couple", name: "情侣", en: "Couple", icon: "heart", tint: "pink", blurb: "把日常的默契，说成一句具体的话。" },
  { id: "dating", name: "暧昧期", en: "Dating", icon: "petal", tint: "pink", blurb: "还没确定关系，也可以先问真问题。" },
  { id: "spouse", name: "夫妻", en: "Spouse", icon: "ring", tint: "cream", blurb: "结婚之后，重新认识一次对方。" },
  { id: "friends", name: "朋友", en: "Friends", icon: "people", tint: "green", blurb: "不必刻意热络，也能聊得深一点。" },
  { id: "classmates", name: "同学", en: "Classmates", icon: "book", tint: "blue", blurb: "从同一间教室出发，聊到各自的路。" },
  { id: "family", name: "家人", en: "Family", icon: "home", tint: "cream", blurb: "把不好意思说的话，放进一张卡里。" },
  { id: "roommates", name: "室友", en: "Roommates", icon: "moon", tint: "lilac", blurb: "关灯前的十分钟，也能成为回忆。" },
  { id: "colleagues", name: "同事", en: "Colleagues", icon: "work", tint: "blue", blurb: "在工位之外，认识坐在旁边的人。" },
  { id: "close-friends", name: "闺蜜", en: "Close Friends", icon: "flower", tint: "pink", blurb: "那些只跟一个人讲的碎碎念。" },
  { id: "best-friends", name: "挚友", en: "Best Friends", icon: "star", tint: "green", blurb: "认识很久，也还有没问过的问题。" },
  { id: "siblings", name: "兄弟姐妹", en: "Siblings", icon: "people", tint: "cream", blurb: "一起长大的人，也有各自的版本。" },
  { id: "parent-child", name: "亲子", en: "Parent & Child", icon: "sun", tint: "pink", blurb: "换一个位置，听听彼此的想法。" },
  { id: "teammates", name: "队友", en: "Teammates", icon: "flag", tint: "blue", blurb: "赢之前，先知道彼此在意什么。" },
  { id: "partner", name: "搭档", en: "Partner", icon: "link", tint: "green", blurb: "把合作里的小事，摊开来讲。" },
  { id: "travel-buddies", name: "旅伴", en: "Travel Buddies", icon: "globe", tint: "green", blurb: "行程之外的对话，才是旅行的纪念品。" },
  { id: "pen-pals", name: "笔友", en: "Pen Pals", icon: "mail", tint: "lilac", blurb: "隔着距离，也能交换真实的生活。" },
  { id: "neighbors", name: "邻居", en: "Neighbors", icon: "cup", tint: "cream", blurb: "从点头之交，到愿意坐下来聊。" },
  { id: "new-friends", name: "新朋友", en: "New Friends", icon: "spark", tint: "blue", blurb: "第一次见面，也有好问题可用。" },
];

export const ACTIVITIES: { id: ActivityId; name: string; en: string; blurb: string }[] = [
  { id: "qna", name: "问答", en: "Q&A", blurb: "一人一问一答，轮流把话说完。" },
  { id: "bond", name: "默契", en: "Bond", blurb: "看看你们对同一件事的理解有多近。" },
  { id: "challenge", name: "挑战", en: "Challenge", blurb: "带一点小小的任务感，把话说出口。" },
  { id: "memory", name: "回忆", en: "Memory", blurb: "翻出一段旧时光，重新讲一遍。" },
  { id: "expression", name: "表达", en: "Expression", blurb: "把感谢、喜欢和在意，说具体一点。" },
  { id: "choice", name: "选择", en: "Choice", blurb: "二选一里，藏着真实的偏好。" },
];

export const relationshipMap = Object.fromEntries(
  RELATIONSHIPS.map((r) => [r.id, r]),
) as Record<RelationshipId, Relationship>;

export const activityMap = Object.fromEntries(
  ACTIVITIES.map((a) => [a.id, a]),
) as Record<ActivityId, { id: ActivityId; name: string; en: string; blurb: string }>;

export const TINT_CLASS: Record<string, string> = {
  pink: "tint-pink",
  green: "tint-green",
  blue: "tint-blue",
  cream: "tint-cream",
  lilac: "tint-lilac",
};
