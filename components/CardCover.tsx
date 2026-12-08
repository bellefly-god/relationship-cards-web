import type { Card } from "@/lib/cards";
import type { ActivityId, RelationshipId } from "@/lib/relationships";
import { artCrop, artOf, artSrcSet } from "@/lib/covers";

/**
 * 关系封面：按关系类型画一套「人物关系图」，叠加编号、关系/类型与标题。
 * 全部为内联 SVG，不依赖图片资源，任意卡片都能有一张不重复的封面。
 */

type TintKey = "pink" | "green" | "blue" | "cream" | "lilac";

const TINT: Record<TintKey, { wash: string; ink: string; soft: string }> = {
  pink: { wash: "#f3ddd6", ink: "#b57c6c", soft: "#f7e8e3" },
  green: { wash: "#e5eadb", ink: "#879472", soft: "#eef1e7" },
  blue: { wash: "#e2e9ec", ink: "#7d93a3", soft: "#ecf1f3" },
  cream: { wash: "#f0e0c3", ink: "#b3945f", soft: "#f6ecd9" },
  lilac: { wash: "#e9e2ee", ink: "#9486a6", soft: "#f1ecf4" },
};

const INK = "#5b4a3f";
const PAPER = "#fffcf5";

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

type PersonSpec = { cx: number; cy: number; r: number; ghost?: boolean };

function Person({ p, tint }: { p: PersonSpec; tint: { wash: string; ink: string } }) {
  const r = p.r;
  return (
    <g
      fill={p.ghost ? "none" : tint.wash}
      stroke={p.ghost ? tint.ink : INK}
      strokeWidth={2.2}
      strokeDasharray={p.ghost ? "5 7" : undefined}
      opacity={p.ghost ? 0.7 : 1}
    >
      <circle cx={p.cx} cy={p.cy} r={r} />
      <circle cx={p.cx} cy={p.cy - r * 0.2} r={r * 0.22} fill={p.ghost ? tint.ink : INK} stroke="none" />
      <path
        d={`M ${p.cx - r * 0.4} ${p.cy + r * 0.4} Q ${p.cx} ${p.cy + r * 0.02} ${p.cx + r * 0.4} ${p.cy + r * 0.4}`}
        fill="none"
        stroke={p.ghost ? tint.ink : INK}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </g>
  );
}

function Link({
  d,
  dashed,
  tint,
  width = 1.8,
}: {
  d: string;
  dashed?: boolean;
  tint: string;
  width?: number;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={tint}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={dashed ? "6 8" : undefined}
      opacity={0.75}
    />
  );
}

function Heart({ x, y, tint }: { x: number; y: number; tint: string }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M0 7 C-7 0 -11 -5 -11 -10 C-11 -14.5 -7.6 -17 -4.4 -17 C-2.2 -17 -0.7 -15.6 0 -14 C0.7 -15.6 2.2 -17 4.4 -17 C7.6 -17 11 -14.5 11 -10 C11 -5 7 0 0 7 Z"
      fill={tint}
      opacity={0.55}
    />
  );
}

function Topology({ rel, tint }: { rel: RelationshipId; tint: { wash: string; ink: string } }) {
  const c = tint.ink;
  const P = (cx: number, cy: number, r = 30, ghost?: boolean) => (
    <Person p={{ cx, cy, r, ghost }} tint={tint} />
  );

  switch (rel) {
    case "couple":
      return (
        <>
          <Link d="M 500 300 C 545 244 655 244 700 300" tint={c} />
          <Heart x={600} y={262} tint={c} />
          {P(500, 344, 32)}
          {P(700, 344, 32)}
        </>
      );

    case "dating":
      return (
        <>
          <Link d="M 486 330 C 530 286 660 268 716 300" tint={c} dashed />
          {P(486, 356, 30)}
          {P(716, 326, 30, true)}
          <circle cx={601} cy={276} r={5} fill={c} opacity={0.5} />
        </>
      );

    case "spouse":
      return (
        <>
          <Link d="M 520 318 L 566 292" tint={c} />
          <Link d="M 680 318 L 634 292" tint={c} />
          <g fill="none" stroke={c} strokeWidth={2.4} opacity={0.85}>
            <circle cx={588} cy={266} r={21} />
            <circle cx={612} cy={266} r={21} />
          </g>
          {P(520, 350, 31)}
          {P(680, 350, 31)}
        </>
      );

    case "friends":
      return (
        <>
          <Link d="M 532 344 L 668 344" tint={c} />
          <Link d="M 552 300 C 580 282 620 282 648 300" tint={c} />
          {P(502, 344, 30)}
          {P(698, 344, 30)}
        </>
      );

    case "classmates":
      return (
        <>
          <rect x={392} y={392} width={416} height={7} rx={3.5} fill={c} opacity={0.35} />
          <Link d="M 470 360 L 470 392" tint={c} />
          <Link d="M 730 360 L 730 392" tint={c} />
          <rect x={438} y={374} width={62} height={10} rx={2} fill={c} opacity={0.28} />
          <rect x={700} y={374} width={62} height={10} rx={2} fill={c} opacity={0.28} />
          {P(470, 330, 30)}
          {P(730, 330, 30)}
        </>
      );

    case "family":
      return (
        <>
          <Link d="M 600 288 L 520 372" tint={c} />
          <Link d="M 600 288 L 680 372" tint={c} />
          {P(600, 258, 30)}
          {P(512, 396, 26)}
          {P(688, 396, 26)}
        </>
      );

    case "roommates":
      return (
        <>
          <path d="M 424 332 L 600 226 L 776 332" fill="none" stroke={c} strokeWidth={2} opacity={0.7} />
          <Link d="M 424 428 L 776 428" tint={c} width={1.4} />
          {P(510, 372, 28)}
          {P(690, 372, 28)}
        </>
      );

    case "colleagues":
      return (
        <>
          <Link d="M 468 300 L 732 300" tint={c} width={1.4} />
          <Link d="M 468 300 L 468 330" tint={c} />
          <Link d="M 600 300 L 600 330" tint={c} />
          <Link d="M 732 300 L 732 330" tint={c} />
          {P(468, 360, 28)}
          {P(600, 360, 28)}
          {P(732, 360, 28)}
        </>
      );

    case "close-friends":
      return (
        <>
          <circle cx={532} cy={344} r={74} fill={tint.wash} opacity={0.55} />
          <circle cx={668} cy={344} r={74} fill={tint.wash} opacity={0.55} />
          <circle cx={532} cy={344} r={74} fill="none" stroke={c} strokeWidth={1.6} opacity={0.6} />
          <circle cx={668} cy={344} r={74} fill="none" stroke={c} strokeWidth={1.6} opacity={0.6} />
          {P(532, 344, 28)}
          {P(668, 344, 28)}
        </>
      );

    case "best-friends":
      return (
        <>
          <Link d="M 452 350 C 520 300 680 300 748 350" tint={c} />
          <Link d="M 430 418 L 770 418" tint={c} width={1.4} />
          {[430, 515, 600, 685, 770].map((x) => (
            <circle key={x} cx={x} cy={418} r={4} fill={c} opacity={0.55} />
          ))}
          {P(462, 366, 30)}
          {P(738, 366, 30)}
        </>
      );

    case "siblings":
      return (
        <>
          <Link d="M 600 286 L 524 366" tint={c} />
          <Link d="M 600 286 L 676 366" tint={c} />
          <circle cx={600} cy={262} r={17} fill={tint.wash} stroke={c} strokeWidth={2} />
          {P(518, 392, 27)}
          {P(682, 392, 27)}
        </>
      );

    case "parent-child":
      return (
        <>
          <Link d="M 560 350 C 610 350 650 366 682 380" tint={c} />
          {P(540, 336, 40)}
          {P(700, 392, 23)}
        </>
      );

    case "teammates":
      return (
        <>
          <Link d="M 600 296 L 512 382" tint={c} />
          <Link d="M 600 296 L 688 382" tint={c} />
          <Link d="M 512 382 L 688 382" tint={c} />
          <path d="M 792 250 L 792 330" stroke={c} strokeWidth={2} opacity={0.7} />
          <path d="M 792 250 L 830 264 L 792 278 Z" fill={c} opacity={0.4} />
          {P(600, 266, 27)}
          {P(508, 404, 25)}
          {P(692, 404, 25)}
        </>
      );

    case "partner":
      return (
        <>
          <path
            d="M 556 344 C 556 296 644 296 644 344 C 644 392 556 392 556 344"
            fill="none"
            stroke={c}
            strokeWidth={2.2}
            opacity={0.8}
          />
          {P(486, 344, 29)}
          {P(714, 344, 29)}
        </>
      );

    case "travel-buddies":
      return (
        <>
          <Link d="M 676 336 C 730 306 770 288 806 258" tint={c} dashed />
          <path d="M 806 258 L 818 292 L 792 288 Z" fill={c} opacity={0.45} />
          <circle cx={806} cy={252} r={7} fill={c} opacity={0.55} />
          {P(452, 372, 30)}
          {P(648, 372, 30)}
        </>
      );

    case "pen-pals":
      return (
        <>
          <Link d="M 432 336 C 500 236 700 236 768 336" tint={c} dashed />
          <path d="M 578 268 L 640 250 L 604 300 Z" fill={c} opacity={0.4} />
          {P(406, 372, 28)}
          {P(794, 372, 28)}
        </>
      );

    case "neighbors":
      return (
        <>
          <g fill="none" stroke={c} strokeWidth={2} opacity={0.7}>
            <path d="M 396 306 L 468 254 L 540 306" />
            <path d="M 660 306 L 732 254 L 804 306" />
            <rect x={396} y={306} width={144} height={94} />
            <rect x={660} y={306} width={144} height={94} />
          </g>
          <Link d="M 540 400 L 660 400" tint={c} width={1.4} />
          {P(468, 364, 20)}
          {P(732, 364, 20)}
        </>
      );

    case "new-friends":
      return (
        <>
          <Link d="M 500 352 L 560 352" tint={c} dashed />
          <Link d="M 640 352 L 700 352" tint={c} dashed />
          <circle cx={600} cy={352} r={7} fill={c} opacity={0.35} />
          {P(470, 352, 30)}
          {P(730, 352, 30, true)}
        </>
      );

    default:
      return (
        <>
          <Link d="M 540 344 L 660 344" tint={c} />
          {P(520, 344, 30)}
          {P(680, 344, 30)}
        </>
      );
  }
}

function ActivityMark({ activity, tint }: { activity: ActivityId; tint: string }) {
  const common = {
    fill: "none" as const,
    stroke: tint,
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    opacity: 0.62,
  };
  switch (activity) {
    case "qna":
      return (
        <g transform="translate(600 508)">
          <path d="M -19 -12 h 38 a 8 8 0 0 1 8 8 v 14 a 8 8 0 0 1 -8 8 h -22 l -10 9 v -9 h -6 a 8 8 0 0 1 -8 -8 v -14 a 8 8 0 0 1 8 -8 z" {...common} />
          <text x="0" y="12" textAnchor="middle" fontSize="20" fontFamily="var(--serif)" fill={tint} opacity="0.75">
            ?
          </text>
        </g>
      );
    case "bond":
      return (
        <g transform="translate(600 508)">
          <circle cx="-13" cy="0" r="16" {...common} />
          <circle cx="13" cy="0" r="16" {...common} />
        </g>
      );
    case "challenge":
      return (
        <g transform="translate(600 508)">
          <path d="M -12 -20 v 40" {...common} />
          <path d="M -12 -20 L 16 -12 L -12 -4 Z" {...common} />
        </g>
      );
    case "memory":
      return (
        <g transform="translate(600 508)">
          <path d="M 18 -6 A 18 18 0 1 1 4 -18" {...common} />
          <path d="M 4 -18 L 10 -12 M 4 -18 L 12 -22" {...common} />
        </g>
      );
    case "expression":
      return (
        <g transform="translate(600 512)">
          <Heart x={0} y={0} tint={tint} />
        </g>
      );
    case "choice":
      return (
        <g transform="translate(600 508)">
          <path d="M -18 14 L -2 0 L 18 -14" {...common} />
          <path d="M -18 14 L -2 0 L 18 14" {...common} />
        </g>
      );
    default:
      return null;
  }
}

const TINT_OF_REL: Record<RelationshipId, TintKey> = {
  couple: "pink",
  dating: "pink",
  spouse: "cream",
  friends: "green",
  classmates: "blue",
  family: "cream",
  roommates: "lilac",
  colleagues: "blue",
  "close-friends": "pink",
  "best-friends": "green",
  siblings: "cream",
  "parent-child": "pink",
  teammates: "blue",
  partner: "green",
  "travel-buddies": "green",
  "pen-pals": "lilac",
  neighbors: "cream",
  "new-friends": "blue",
};

const ACTIVITY_LABEL: Record<ActivityId, string> = {
  qna: "问答",
  bond: "默契",
  challenge: "挑战",
  memory: "回忆",
  expression: "表达",
  choice: "选择",
};

function layoutTitle(title: string) {
  const t = title.trim();
  if (t.length <= 13) return { lines: [t], size: 58 };
  if (t.length <= 26) return { lines: [t.slice(0, 13), t.slice(13)], size: 52 };
  const first = t.slice(0, 12) + "…";
  return { lines: [first, t.slice(12, 24)], size: 46 };
}

type Props = {
  card: Card;
  relationship: RelationshipId;
  activity: ActivityId;
  relName: string;
  className?: string;
  priority?: boolean;
  /** full: 编号+标题+关系类型；number: 只留编号；none: 不放文字（外部已有） */
  label?: "full" | "number" | "none";
};

export function CardCover({
  card,
  relationship,
  activity,
  relName,
  className,
  priority,
  label: labelMode = "number",
}: Props) {
  const label = `${relName}${ACTIVITY_LABEL[activity]}卡片封面：人物关系图`;

  // 用户上传的封面优先
  if (card.coverUrl) {
    return (
      <img
        className={className}
        src={card.coverUrl}
        alt={`${card.title} 的封面`}
        width={1200}
        height={800}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
      />
    );
  }

  // 有插画底图的关系：全幅插画 + 底部渐隐 + 文字
  const art = artOf(relationship);
  if (art) {
    const crop = artCrop(card.slug);
    const transform = `${crop.flip ? "scaleX(-1) " : ""}scale(${crop.zoom})`;

    return (
      <div
        className={`cover-art${labelMode === "full" ? " is-full" : ""}${
          labelMode === "none" ? " is-plain" : ""
        } ${className ?? ""}`}
      >
        <img
          src={`/images/art/${art}.webp`}
          srcSet={artSrcSet(art)}
          sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 420px"
          width={1200}
          height={800}
          alt={label}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : undefined}
          style={
            {
              objectPosition: `${crop.x}% ${crop.y}%`,
              "--cover-t": transform,
            } as React.CSSProperties
          }
        />
        <span
          className="cover-tint"
          aria-hidden="true"
          style={{ background: TINT[TINT_OF_REL[relationship] ?? "cream"].wash }}
        />
        <span className="cover-veil" aria-hidden="true" />
        {labelMode !== "none" && (
          <span className="cover-txt">
            <span className="cover-no">CARD / {card.number}</span>
            {labelMode === "full" && (
              <>
                <span className="cover-title">{card.title}</span>
                <span className="cover-meta">
                  {relName} · {ACTIVITY_LABEL[activity]}
                </span>
              </>
            )}
          </span>
        )}
      </div>
    );
  }

  const key = TINT_OF_REL[relationship] ?? "cream";
  const tint = TINT[key];
  const h = hash(card.slug);
  const { lines, size } = layoutTitle(card.title);
  const baseY = lines.length === 1 ? 636 : 604;

  const blobs = [
    { cx: 220 + (h % 140), cy: 180 + ((h >> 3) % 120), r: 230 },
    { cx: 980 - ((h >> 5) % 160), cy: 520 + ((h >> 7) % 90), r: 260 },
    { cx: 640 + ((h >> 9) % 220), cy: 700 - ((h >> 11) % 120), r: 200 },
  ];

  return (
    <svg
      className={className}
      viewBox="0 0 1200 800"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        {blobs.map((b, i) => (
          <radialGradient key={i} id={`wash-${card.slug}-${i}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={tint.wash} stopOpacity="0.72" />
            <stop offset="58%" stopColor={tint.soft} stopOpacity="0.34" />
            <stop offset="100%" stopColor={PAPER} stopOpacity="0" />
          </radialGradient>
        ))}
      </defs>

      <rect width="1200" height="800" fill={PAPER} />
      {blobs.map((b, i) => (
        <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill={`url(#wash-${card.slug}-${i})`} />
      ))}
      <rect x="26" y="26" width="1148" height="748" rx="10" fill="none" stroke={INK} strokeOpacity="0.12" />

      <g fontFamily="var(--sans)">
        <text x="72" y="92" fontSize="17" letterSpacing="3.4" fill={INK} fillOpacity="0.55">
          CARD / {card.number}
        </text>
        <text
          x="1128"
          y="92"
          fontSize="17"
          letterSpacing="2.6"
          textAnchor="end"
          fill={tint.ink}
          fillOpacity="0.9"
        >
          {relName} · {ACTIVITY_LABEL[activity]}
        </text>
      </g>

      <g transform="translate(600 344) scale(1.5) translate(-600 -344)">
        <Topology rel={relationship} tint={tint} />
      </g>

      <ActivityMark activity={activity} tint={tint.ink} />

      <g fontFamily="var(--serif)" textAnchor="middle" fill={INK}>
        {lines.map((line, i) => (
          <text
            key={i}
            x="600"
            y={baseY + i * Math.round(size * 1.28)}
            fontSize={size}
            fontWeight="600"
            letterSpacing="1"
          >
            {line}
          </text>
        ))}
      </g>

      <line x1="520" y1="744" x2="680" y2="744" stroke={INK} strokeOpacity="0.12" />
    </svg>
  );
}
