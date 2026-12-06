import type { Metadata } from "next";
import { absoluteUrl, SITE } from "./site";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  keywords?: string[];
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
};

export function buildMetadata({
  title,
  description,
  path,
  image = "/og.png",
  type = "website",
  keywords,
  noIndex = false,
  publishedTime,
  modifiedTime,
}: MetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords: keywords ?? [...SITE.keywords],
    alternates: { canonical: path },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type,
      images: [{ url: absoluteUrl(image), width: 1200, height: 630, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: SITE.nameEn,
    url: SITE.url,
    logo: absoluteUrl("/icon.svg"),
    foundingDate: SITE.founded,
    description: SITE.description,
    email: SITE.email,
    sameAs: [] as string[],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: SITE.url,
    name: SITE.name,
    alternateName: SITE.nameEn,
    description: SITE.description,
    inLanguage: "zh-CN",
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE.url}/plaza?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function itemListJsonLd(
  name: string,
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function creativeWorkJsonLd(input: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  author: string;
  keywords: string[];
  likes: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: input.title,
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    image: absoluteUrl(input.image),
    datePublished: input.datePublished,
    dateModified: input.datePublished,
    inLanguage: "zh-CN",
    genre: "关系话题卡片",
    keywords: input.keywords.join(", "),
    author: { "@type": "Person", name: input.author },
    publisher: { "@id": ORG_ID },
    interactionStatistic: {
      "@type": "InteractionCounter",
      interactionType: "https://schema.org/LikeAction",
      userInteractionCount: input.likes,
    },
    isAccessibleForFree: true,
  };
}

export function howToJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "如何使用关系互动卡",
    description: "三步抽取一张关系话题卡，并和另一个人轮流回答。",
    totalTime: "PT5M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "选择关系与题型",
        text: "在抽卡页选择你想聊的关系（如情侣、朋友、家人）和互动类型（问答、默契、挑战、回忆、表达、选择）。",
        url: absoluteUrl("/draw"),
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "启动扭蛋机抽卡",
        text: "点击「启动扭蛋」，系统会从符合条件的卡片中随机抽取一张，展示问题与互动说明。",
        url: absoluteUrl("/draw"),
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "轮流回答",
        text: "一个人先回答，另一个人听完再说，中途不打断。答完可以收藏、再抽一次，或邀请对方一起玩。",
        url: absoluteUrl("/guide"),
      },
    ],
  };
}
