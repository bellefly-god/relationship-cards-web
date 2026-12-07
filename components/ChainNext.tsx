"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

type Step = { slug: string; title: string; summary: string; step: number };

type Props = {
  chainId: string;
  chainName: string;
  currentStep: number;
  total: number;
  siblings: Step[];
};

export function ChainNext({ chainId, chainName, currentStep, total, siblings }: Props) {
  const [index, setIndex] = useState(0);
  const [rolled, setRolled] = useState(false);

  // 随机推荐：挂载后再摇，避免服务端与客户端不一致
  useEffect(() => {
    if (siblings.length <= 1) return;
    setIndex(Math.floor(Math.random() * siblings.length));
    setRolled(true);
  }, [siblings.length]);

  if (siblings.length === 0) return null;
  const next = siblings[index] ?? siblings[0];

  function reroll() {
    if (siblings.length <= 1) return;
    let n = index;
    while (n === index) n = Math.floor(Math.random() * siblings.length);
    setIndex(n);
  }

  return (
    <section className="chain-block" aria-labelledby="chain-next-title">
      <div className="chain-head">
        <span className="eyebrow">SERIES / 追问系列</span>
        <h2 id="chain-next-title" className="chain-title">
          「{chainName}」第 {currentStep} 张，共 {total} 张
        </h2>
        <div className="chain-dots" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={i + 1 <= currentStep ? "dot on" : "dot"} />
          ))}
        </div>
        <p className="chain-note">
          顺着刚才的回答往下问，一次只问一张。不想接着聊也没关系，卡片只是开场。
        </p>
      </div>

      <div className="chain-next">
        <span className="chain-step">下一张 · 第 {next.step} 张</span>
        <h3>{next.title}</h3>
        <p>{next.summary}</p>
        <div className="chain-actions">
          <Link href={`/card/${next.slug}?from=chain`} className="btn btn-primary btn-sm">
            <Icon name="arrow" size={14} />
            继续问下去
          </Link>
          {siblings.length > 1 && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={reroll}>
              <Icon name="refresh" size={14} />
              换一张
            </button>
          )}
          <Link href={`/chain/${chainId}`} className="btn btn-ghost btn-sm">
            看整个系列
          </Link>
        </div>
        {rolled && (
          <p className="chain-hint" aria-live="polite">
            这张是随机挑的，也可以从系列里自己选。
          </p>
        )}
      </div>
    </section>
  );
}
